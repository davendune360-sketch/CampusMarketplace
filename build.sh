#!/usr/bin/env bash
# Exit on error
set -o errexit

pip install -r requirements.txt
python backend/manage.py collectstatic --no-input
python backend/manage.py migrate
python backend/manage.py createsuperuser --noinput --email admin@campus.com
python backend/manage.py migrate
python backend/manage.py shell -c "from users.models import User; u, created = User.objects.get_or_create(email='admin@campus.com'); u.is_superuser = True; u.is_staff = True; u.role = 'seller'; u.set_password('Admin123!'); u.save(); print('Superuser ready!')"
python backend/manage.py makemigrations
python backend/manage.py migrate
python backend/manage.py shell -c "from users.models import User; u, created = User.objects.get_or_create(email='admin@campus.com'); u.is_superuser = True; u.is_staff = True; u.role = 'seller'; u.set_password('Admin123!'); u.save(); print('Superuser ready!')"