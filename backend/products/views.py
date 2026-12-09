
from rest_framework import generics, permissions

from .models import Product
from .serializers import ProductSerializer, CategorySerializer
from .models import Category
from .permissions import IsSellerOrReadOnly


class CategoryListView(generics.ListAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]


class ProductListCreateView(generics.ListCreateAPIView):
    serializer_class = ProductSerializer

    def get_queryset(self):
        return Product.objects.filter(
            is_available=True
        ).select_related('seller', 'category')

    def get_permissions(self):
        if self.request.method == 'POST':
            return [permissions.IsAuthenticated()]

        return [permissions.AllowAny()]

    def perform_create(self, serializer):
        serializer.save(seller=self.request.user)


class ProductDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = ProductSerializer

    permission_classes = [
        permissions.IsAuthenticatedOrReadOnly,
        IsSellerOrReadOnly,
    ]

    queryset = Product.objects.select_related(
        'seller', 'category'
    )
