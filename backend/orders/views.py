from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions
from .models import Order, OrderItem

class SellerSalesView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        items = OrderItem.objects.filter(
            product__seller=request.user
        ).select_related('order', 'product').order_by('-order__created_at')

        data = []
        for item in items:
            payment = item.order.payments.last() if hasattr(item.order, 'payments') else None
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