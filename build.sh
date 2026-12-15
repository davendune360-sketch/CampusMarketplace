#!/usr/bin/env bash
set -o errexit

pip install -r requirements.txt
python backend/manage.py collectstatic --no-input
python backend/manage.py migrate

python backend/manage.py shell -c "from users.models import User; u, created = User.objects.get_or_create(email='admin@campusmarket.com'); u.is_superuser = True; u.is_staff = True; u.is_active = True; u.set_password('CampusAdmin2026!'); u.save(); print('NEW ADMIN CREATED:', u.email, u.is_staff, u.is_superuser, u.is_active)"