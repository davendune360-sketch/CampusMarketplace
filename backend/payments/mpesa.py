
import base64
from datetime import datetime
import requests

from django.conf import settings


BASE_URL = (
    'https://sandbox.safaricom.co.ke'
    if settings.MPESA_ENVIRONMENT == 'sandbox'
    else 'https://api.safaricom.co.ke'
)


def get_access_token():
    url = f'{BASE_URL}/oauth/v1/generate?grant_type=client_credentials'

    response = requests.get(
        url,
        auth=(
            settings.MPESA_CONSUMER_KEY,
            settings.MPESA_CONSUMER_SECRET
        ),
        timeout=30
    )

    response.raise_for_status()
    return response.json()['access_token']


def generate_password():
    timestamp = datetime.now().strftime('%Y%m%d%H%M%S')

    data = (
        f'{settings.MPESA_SHORTCODE}'
        f'{settings.MPESA_PASSKEY}'
        f'{timestamp}'
    )

    password = base64.b64encode(data.encode()).decode()

    return password, timestamp


def initiate_stk_push(phone_number, amount, order_id):
    access_token = get_access_token()
    password, timestamp = generate_password()

    url = f'{BASE_URL}/mpesa/stkpush/v1/processrequest'

    headers = {
        'Authorization': f'Bearer {access_token}',
        'Content-Type': 'application/json',
    }

    payload = {
        'BusinessShortCode': settings.MPESA_SHORTCODE,
        'Password': password,
        'Timestamp': timestamp,
        'TransactionType': 'CustomerPayBillOnline',
        'Amount': int(amount),
        'PartyA': phone_number,
        'PartyB': settings.MPESA_SHORTCODE,
        'PhoneNumber': phone_number,
        'CallBackURL': settings.MPESA_CALLBACK_URL,
        'AccountReference': f'Order{order_id}',
        'TransactionDesc': f'Payment for Order {order_id}',
    }

    response = requests.post(
        url,
        json=payload,
        headers=headers,
        timeout=30
    )

    response.raise_for_status()
    return response.json()
