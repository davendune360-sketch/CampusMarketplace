
from rest_framework import serializers
from .models import Category, Product


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'description']


class ProductSerializer(serializers.ModelSerializer):
    seller_email = serializers.ReadOnlyField(source='seller.email')
    seller_name = serializers.ReadOnlyField(source='seller.display_name')
    seller_phone = serializers.ReadOnlyField(source='seller.contact_phone')
    
    class Meta:
        model = Product
        fields = '__all__' # Or list all your fields + 'seller_name', 'seller_phone'