
import re
from decimal import Decimal, InvalidOperation

from django.conf import settings
from django.db import transaction
from django.http import JsonResponse
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt

from rest_framework import permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from orders.models import Order
from .models import Payment
from .mpesa import initiate_stk_push


def normalize_phone_number(phone):
    phone = re.sub(r'\D', '', str(phone))

    if phone.startswith('0') and len(phone) == 10:
        phone = '254' + phone[1:]
    elif phone.startswith('7') or phone.startswith('1'):
        if len(phone) == 9:
            phone = '254' + phone

    if not re.fullmatch(r'254[17]\d{8}', phone):
        raise ValueError('Enter a valid Kenyan phone number.')

    return phone


class InitiatePaymentView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        order_id = request.data.get('order_id')
        phone_number = request.data.get('phone_number')

        if not order_id or not phone_number:
            return Response(
                {'error': 'Order ID and phone number are required.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            phone_number = normalize_phone_number(phone_number)
        except ValueError as error:
            return Response(
                {'error': str(error)},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            order = Order.objects.get(
                id=order_id,
                buyer=request.user
            )
        except (Order.DoesNotExist, ValueError, TypeError):
            return Response(
                {'error': 'Order not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        if order.status != 'PENDING':
            return Response(
                {'error': 'This order is not awaiting payment.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            amount = Decimal(order.total_amount)
            if amount <= 0 or amount != amount.to_integral_value():
                raise ValueError
        except (InvalidOperation, ValueError):
            return Response(
                {'error': 'Order amount must be a positive whole number.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        callback_url = settings.MPESA_CALLBACK_URL or ''
        if not callback_url.startswith('https://') or 'your-public-callback-url' in callback_url:
            return Response(
                {'error': 'A valid public HTTPS M-Pesa callback URL must be configured first.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if Payment.objects.filter(order=order, status='PENDING').exists():
            return Response(
                {'error': 'A payment request is already pending for this order.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        payment = Payment.objects.create(
            order=order,
            buyer=request.user,
            amount=amount,
            phone_number=phone_number,
            status='PENDING'
        )

        try:
            result = initiate_stk_push(
                phone_number,
                amount,
                order.id
            )

            payment.merchant_request_id = result.get('MerchantRequestID', '')
            payment.checkout_request_id = result.get('CheckoutRequestID')
            payment.result_description = result.get('ResponseDescription', '')
            payment.save()

            if result.get('ResponseCode') != '0':
                payment.status = 'FAILED'
                payment.save(update_fields=['status', 'updated_at'])

                return Response(
                    {'error': result.get('ResponseDescription', 'STK Push request was rejected.')},
                    status=status.HTTP_400_BAD_REQUEST
                )

            return Response({
                'message': 'STK Push sent. Check your phone and enter your M-Pesa PIN.',
                'payment_id': payment.id,
                'order_id': order.id,
                'amount': str(payment.amount),
                'status': payment.status,
            }, status=status.HTTP_200_OK)

        except Exception:
            payment.status = 'FAILED'
            payment.result_description = 'Unable to communicate with M-Pesa. Please try again.'
            payment.save()

            return Response(
                {'error': payment.result_description},
                status=status.HTTP_502_BAD_GATEWAY
            )


@method_decorator(csrf_exempt, name='dispatch')
class MpesaCallbackView(APIView):
    permission_classes = [permissions.AllowAny]
    authentication_classes = []

    def post(self, request):
        callback = request.data.get('Body', {}).get('stkCallback', {})

        checkout_id = callback.get('CheckoutRequestID')
        result_code = callback.get('ResultCode')
        result_description = callback.get('ResultDesc', '')

        if not checkout_id:
            return JsonResponse({'ResultCode': 0, 'ResultDesc': 'Accepted'})

        with transaction.atomic():
            payment = Payment.objects.select_for_update().filter(
                checkout_request_id=checkout_id
            ).first()

            if payment is None or payment.status == 'SUCCESSFUL':
                return JsonResponse({'ResultCode': 0, 'ResultDesc': 'Accepted'})

            if str(result_code) != '0':
                payment.status = 'FAILED'
                payment.result_description = result_description
                payment.save()
                return JsonResponse({'ResultCode': 0, 'ResultDesc': 'Accepted'})

            metadata_items = (
                callback.get('CallbackMetadata', {}).get('Item', [])
            )
            metadata = {
                item.get('Name'): item.get('Value')
                for item in metadata_items
            }

            receipt = metadata.get('MpesaReceiptNumber')
            callback_amount = metadata.get('Amount')
            callback_phone = metadata.get('PhoneNumber')

            if (
                not receipt
                or callback_amount is None
                or Decimal(str(callback_amount)) != payment.amount
                or (
                    callback_phone is not None
                    and str(callback_phone) != payment.phone_number
                )
            ):
                payment.result_description = (
                    'Callback details could not be verified. Payment requires review.'
                )
                payment.save()
                return JsonResponse({'ResultCode': 0, 'ResultDesc': 'Accepted'})

            payment.status = 'SUCCESSFUL'
            payment.mpesa_receipt_number = str(receipt)
            payment.result_description = result_description
            payment.save()

            payment.order.status = 'PAID'
            payment.order.save(update_fields=['status', 'updated_at'])

        return JsonResponse({'ResultCode': 0, 'ResultDesc': 'Accepted'})


class PaymentStatusView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, payment_id):
        try:
            payment = Payment.objects.get(
                id=payment_id,
                buyer=request.user
            )
        except Payment.DoesNotExist:
            return Response(
                {'error': 'Payment not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        return Response({
            'payment_id': payment.id,
            'order_id': payment.order_id,
            'amount': str(payment.amount),
            'status': payment.status,
            'receipt_number': payment.mpesa_receipt_number,
            'description': payment.result_description,
        })
