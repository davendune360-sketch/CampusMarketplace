
from rest_framework import permissions


class IsSellerOrReadOnly(permissions.BasePermission):
    """
    Allow anyone to view products.
    Only the product owner can edit or delete.
    """

    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True

        return (
            request.user
            and request.user.is_authenticated
            and obj.seller == request.user
        )

