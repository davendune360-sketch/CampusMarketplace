from django.contrib import admin
from .models import Payment


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'order',
        'buyer',
        'amount',
        'phone_number',
        'status',
        'mpesa_receipt_number',
        'created_at',
    )

    list_filter = ('status', 'created_at')
    search_fields = (
        'mpesa_receipt_number',
        'phone_number',
        'checkout_request_id',
    )