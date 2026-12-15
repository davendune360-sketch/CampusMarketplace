import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import toast from 'react-hot-toast';

export default function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [phone, setPhone] = useState('254708374149');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('cart/')
      .then(res => setCart(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const startCheckout = () => {
    setShowPhoneModal(true);
  };

  const confirmCheckout = async () => {
    if (!phone || phone.length < 10) {
      toast('Enter a valid phone number.', { icon: '⚠️' });
      return;
    }
    setSubmitting(true);
    try {
      const orderRes = await api.post('orders/checkout/');
      const orderId = orderRes.data.id;

      await api.post('payments/initiate/', { order_id: orderId, phone_number: phone });

      toast.success('STK Push sent! Check your phone.');
      setShowPhoneModal(false);
      navigate('/orders');
    } catch (err) {
      const data = err.response?.data;
      const message =
        (data && (data.error || data.detail || data.message)) ||
        (typeof data === 'string' ? data : null) ||
        'Unable to complete checkout. Please try again.';

      toast(message, { icon: '⚠️' });
    } finally {
      setSubmitting(false);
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
      <button
        onClick={startCheckout}
        style={{ padding: '10px 20px', background: '#198754', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}
      >
        Pay with M-Pesa
      </button>

      {showPhoneModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.55)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000,
        }}>
          <div style={{
            background: '#fff', borderRadius: 14, padding: 28, width: '92%', maxWidth: 380,
            boxShadow: '0 20px 50px rgba(0,0,0,0.25)',
          }}>
            <h3 style={{ margin: '0 0 6px', color: '#0f172a' }}>Confirm M-Pesa Payment</h3>
            <p style={{ margin: '0 0 18px', fontSize: 14, color: '#64748b' }}>
              Enter the M-Pesa phone number to receive the STK push.
            </p>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="2547XXXXXXXX"
              style={{
                width: '100%', padding: '12px 14px', fontSize: 15,
                border: '1px solid #d6dbe1', borderRadius: 10, boxSizing: 'border-box',
              }}
            />
            <div style={{ display: 'flex', gap: 10, marginTop: 20, justifyContent: 'flex-end' }}>
              <button
                onClick={() => setShowPhoneModal(false)}
                disabled={submitting}
                style={{ padding: '10px 16px', background: '#e2e8f0', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600 }}
              >
                Cancel
              </button>
              <button
                onClick={confirmCheckout}
                disabled={submitting}
                style={{
                  padding: '10px 18px', background: '#198754', color: '#fff',
                  border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600,
                }}
              >
                {submitting ? 'Sending…' : 'Send STK Push'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}