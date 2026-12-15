from rest_framework import serializers
from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):
    product_name = serializers.ReadOnlyField(source='product.name')

    class Meta:
        model = OrderItem
        fields = ('id', 'product', 'product_name', 'quantity', 'price')


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    payment_status = serializers.SerializerMethodField()
    receipt = serializers.SerializerMethodField()

    class Meta:
        model = Order
        fields = ('id', 'status', 'total_amount', 'created_at', 'items', 'payment_status', 'receipt')

    def get_payment_status(self, obj):
        p = obj.payments.last()
        return p.status if p else 'N/A'

    def get_receipt(self, obj):
        p = obj.payments.last()
        return p.mpesa_receipt_number if p and p.mpesa_receipt_number else ''