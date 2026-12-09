
from django.contrib import admin
from .models import User


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'email',
        'first_name',
        'last_name',
        'student_registration_number',
        'is_seller',
        'is_staff',
    )

    search_fields = (
        'email',
        'student_registration_number',
        'first_name',
        'last_name',
    )

    list_filter = ('is_seller', 'is_staff', 'is_active')
