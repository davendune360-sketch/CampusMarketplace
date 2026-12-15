#!/usr/bin/env bash
set -o errexit

pip install -r requirements.txt
python backend/manage.py collectstatic --no-input
python backend/manage.py migrate

# Create admin superuser if it doesn't exist
python backend/manage.py shell -c "from users.models import User; u, created = User.objects.get_or_create(email='admin@campus.com'); u.is_superuser = True; u.is_staff = True; u.is_active = True; u.set_password('Admin123!'); u.save(); print('active:', u.is_active, 'staff:', u.is_staff, 'super:', u.is_superuser, 'pw_ok:', u.check_password('Admin123!'))"