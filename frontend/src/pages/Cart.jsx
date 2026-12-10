import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('cart/')
      .then(res => setCart(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

      const checkout = async () => {
    try {
      // 1. Create the order (FIXED URL HERE)
      console.log("Creating order...");
      const orderRes = await api.post('orders/checkout/'); 
      const orderId = orderRes.data.id;
      console.log("Order created:", orderId);

      // 2. Prompt for phone number
      const phone = prompt("Enter M-Pesa phone number (e.g., 254708374149):", "254708374149");
      if (!phone) return;

      // 3. Initiate STK Push
      console.log("Initiating M-Pesa for order:", orderId);
      const payRes = await api.post('payments/initiate/', { order_id: orderId, phone_number: phone });
      console.log("Payment initiated:", payRes.data);
      
      alert("STK Push sent! Check your phone.");
      navigate('/orders');
    } catch (err) {
      console.error("Checkout error details:", err.response?.data || err.message);
      const errorDetails = err.response?.data 
        ? JSON.stringify(err.response.data) 
        : err.message;
      alert("Checkout failed: " + errorDetails);
    }
  };

  if (loading) return <p>Loading cart...</p>;
  if (!cart || !cart.items || cart.items.length === 0) return <p>Your cart is empty.</p>;

  return (
    <div>
      <h2>Your Cart</h2>
      <ul>
        {cart.items.map(item => (
          <li key={item.id}>{item.product_name} - {item.quantity} x KES {item.product_price}</li>
        ))}
      </ul>
      <h3>Total: KES {cart.total_price}</h3>
      <button onClick={checkout} style={{ padding: '10px 20px', background: 'green', color: 'white' }}>
        Pay with M-Pesa
      </button>
    </div>
  );
}