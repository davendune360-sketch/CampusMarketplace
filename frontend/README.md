# Campus Marketplace

**Live Site:** [https://campus-marketplace-one-ruby.vercel.app](https://campus-marketplace-one-ruby.vercel.app)  
**Backend API:** [https://campus-marketplace-backend-3gto.onrender.com/api/](https://campus-marketplace-backend-3gto.onrender.com/api/)

A full-stack e-commerce marketplace built for university students to buy and sell items securely within their campus community.

## Features

- **Role-Based Access Control:** Separate Buyer and Seller accounts with dedicated dashboards and permissions.
- **Authentication:** Secure email-based login using JSON Web Tokens (JWT).
- **Product Management:** Sellers can add, view, and manage their inventory with images and pricing.
- **Shopping Cart & Orders:** Buyers can browse products, manage a cart, and place orders.
- **M-Pesa Integration:** Integrated Safaricom Daraja API for STK Push mobile payments.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.

## Tech Stack

- **Frontend:** React (Vite), React Router, Axios, React Hot Toast
- **Backend:** Django, Django REST Framework, SimpleJWT
- **Database:** PostgreSQL
- **Payments:** Safaricom Daraja API (M-Pesa STK Push)
- **Deployment:** Vercel (Frontend) & Render (Backend)

## Local Setup

### Backend
1. Clone the repository:
   `git clone https://github.com/davendune360-sketch/CampusMarketplace.git`
2. Navigate to the project root.
3. Create and activate a virtual environment:
   `python -m venv .venv`
   `.\.venv\Scripts\Activate.ps1` (Windows)
4. Install dependencies:
   `python -m pip install -r requirements.txt`
5. Create a `.env` file in the root directory with your database and Daraja credentials.
6. Run migrations:
   `python backend/manage.py migrate`
7. Start the server:
   `python backend/manage.py runserver`

### Frontend
1. Navigate to the frontend folder:
   `cd frontend`
2. Install dependencies:
   `npm install`
3. Start the development server:
   `npm run dev`

## API Endpoints

- `POST /api/users/register/` — Register a new user
- `POST /api/token/` — Obtain JWT access and refresh tokens
- `GET /api/products/` — List all products
- `POST /api/cart/add/` — Add an item to the cart
- `POST /api/orders/checkout/` — Create an order from the cart
- `POST /api/payments/initiate/` — Initiate M-Pesa STK Push
- `POST /api/payments/callback/` — Handle Safaricom payment callbacks

## License

This project is for academic purposes.