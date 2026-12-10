# Campus Marketplace

A full-stack e-commerce marketplace designed for university students to buy and sell items securely. 

## Tech Stack
- **Frontend:** React (Vite), React Router, Axios
- **Backend:** Django, Django REST Framework, PostgreSQL
- **Authentication:** JSON Web Tokens (JWT)
- **Payments:** Safaricom M-Pesa (Daraja API - STK Push)

## Core Features
- **Authentication:** Role-based access (Buyer / Seller).
- **Seller Dashboard:** Add, view, and delete product listings.
- **Buyer Flow:** Browse products, manage cart, and checkout.
- **M-Pesa Integration:** Real-time STK Push initiation and asynchronous callback handling.

## Setup Instructions (Local)

### Prerequisites
- Python 3.10+
- Node.js & npm
- PostgreSQL

### Backend Setup
1. Clone the repository.
2. Create a `.env` file in the root directory and add your Daraja keys, DB credentials, and `MPESA_CALLBACK_URL`.
3. Create and activate a virtual environment: `python -m venv .venv`
4. Install dependencies: `python -m pip install -r requirements.txt`
5. Run migrations: `python backend/manage.py migrate`
6. Start the server: `python backend/manage.py runserver`

### Frontend Setup
1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open `http://localhost:5173` in your browser.

## API Endpoints
- `POST /api/users/register/` - Register a new user
- `POST /api/token/` - Obtain JWT token
- `GET /api/products/` - List all products
- `POST /api/cart/add/` - Add item to cart
- `POST /api/orders/checkout/` - Create order from cart
- `POST /api/payments/initiate/` - Trigger M-Pesa STK Push