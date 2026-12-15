from decimal import Decimal
from django.db import transaction
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from cart.models import Cart
from .models import Order, OrderItem
from .serializers import OrderSerializer


class CheckoutView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    @transaction.atomic
    def post(self, request):
        try:
            cart = Cart.objects.prefetch_related('items__product').get(buyer=request.user)
        except Cart.DoesNotExist:
            return Response({'error': 'Your cart is empty.'}, status=status.HTTP_400_BAD_REQUEST)

        cart_items = list(cart.items.all())
        if not cart_items:
            return Response({'error': 'Your cart is empty.'}, status=status.HTTP_400_BAD_REQUEST)

        total = Decimal('0.00')
        for item in cart_items:
            if not item.product.is_available:
                return Response({'error': f'{item.product.name} is no longer available.'}, status=status.HTTP_400_BAD_REQUEST)
            if item.product.seller_id == request.user.id:
                return Response({'error': 'You cannot purchase your own product.'}, status=status.HTTP_400_BAD_REQUEST)
            total += item.product.price * item.quantity

        order = Order.objects.create(buyer=request.user, total_amount=total)
        OrderItem.objects.bulk_create([
            OrderItem(order=order, product=item.product, quantity=item.quantity, price=item.product.price)
            for item in cart_items
        ])
        cart.items.all().delete()
        serializer = OrderSerializer(order)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class OrderListView(generics.ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(buyer=self.request.user).prefetch_related('items__product')


class SellerSalesView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        items = OrderItem.objects.filter(
            product__seller=request.user
        ).select_related('order', 'product').order_by('-order__created_at')

        data = []
        for item in items:
            payments = getattr(item.order, 'payments', None)
            payment = payments.last() if payments else None
            data.append({
                'order_id': item.order.id,
                'product': item.product.name,
                'quantity': item.quantity,
                'price': str(item.price),
                'total': str(item.price * item.quantity),
                'order_status': item.order.status,
                'payment_status': payment.status if payment else 'N/A',
                'receipt': payment.mpesa_receipt_number if payment else '',
                'date': item.order.created_at,
            })
        return Response(data)