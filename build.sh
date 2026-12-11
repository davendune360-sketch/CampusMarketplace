#!/usr/bin/env bash
set -o errexit

pip install -r requirements.txt

# 1. Delete the old migration files (just in case)
rm -f backend/users/migrations/000*.py
rm -f backend/products/migrations/000*.py
rm -f backend/cart/migrations/000*.py
rm -f backend/orders/migrations/000*.py
rm -f backend/payments/migrations/000*.py

# 2. Run migrations (this will recreate the tables cleanly)
python backend/manage.py makemigrations
python backend/manage.py migrate

# 3. Collect static files
python backend/manage.py collectstatic --no-input

# 4. Create the admin user
python backend/manage.py shell -c "from users.models import User; u, created = User.objects.get_or_create(email='admin@campus.com'); u.is_superuser = True; u.is_staff = True; u.role = 'seller'; u.set_password('Admin123!'); u.save(); print('Superuser ready!')"