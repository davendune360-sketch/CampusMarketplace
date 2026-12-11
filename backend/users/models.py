from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    username = models.CharField(max_length=150, blank=True, null=True)
    
    # Existing fields (keep your email, role, student_registration_number here)
    email = models.EmailField(unique=True)
    role = models.CharField(max_length=20, default='buyer')
    student_registration_number = models.CharField(max_length=20, blank=True, null=True)
    
    # NEW FIELDS:
    display_name = models.CharField(max_length=100, blank=True)
    contact_phone = models.CharField(max_length=20, blank=True)
    profile_picture = models.URLField(blank=True, null=True)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = []

    def __str__(self):
        return self.email