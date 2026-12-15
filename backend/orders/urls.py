from django.urls import path
from .views import CheckoutView, OrderListView, SellerSalesView

urlpatterns = [
    path('checkout/', CheckoutView.as_view(), name='checkout'),
    path('sales/', SellerSalesView.as_view(), name='seller-sales'),
    path('', OrderListView.as_view(), name='order-list'),
]