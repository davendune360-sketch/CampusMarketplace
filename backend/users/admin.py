from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User

class CustomUserAdmin(UserAdmin):
    # This controls what columns show up in the Django Admin list view
    list_display = ('email', 'display_name', 'role', 'contact_phone', 'is_staff')
    list_filter = ('role', 'is_staff', 'is_superuser')
    
    # This organizes the edit form
    fieldsets = (
        (None, {'fields': ('email', 'password')}),
        ('Personal info', {'fields': ('display_name', 'contact_phone', 'profile_picture')}),
        ('Permissions', {'fields': ('role', 'is_active', 'is_staff', 'is_superuser', 'groups', 'user_permissions')}),
        ('Important dates', {'fields': ('last_login', 'date_joined')}),
    )
    
    # This organizes the add form
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('email', 'password1', 'password2', 'role', 'display_name'),
        }),
    )
    
    search_fields = ('email', 'display_name')
    ordering = ('email',)

admin.site.register(User, CustomUserAdmin)