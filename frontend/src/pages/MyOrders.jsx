import { useState, useEffect } from 'react';
import api from '../api';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('orders/')
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '30px 20px' }}>
      <h2 style={{ color: '#212529' }}>My Orders</h2>
      {orders.length === 0 ? <p>No orders yet.</p> : (
        orders.map(order => (
          <div key={order.id} style={{ backgroundColor: '#fff', borderRadius: 10, padding: 20, marginBottom: 15, boxShadow: '0 2px 6px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <strong>Order #{order.id}</strong>
              <span style={{ color: order.status === 'PAID' ? '#198754' : '#b45309', fontWeight: 600 }}>
                {order.status}
              </span>
            </div>
            <p style={{ margin: '4px 0', color: '#6c757d' }}>Total: <strong>KES {order.total_amount}</strong></p>
            <p style={{ margin: '4px 0', color: '#6c757d' }}>Payment: {order.payment_status} {order.receipt && `(Receipt: ${order.receipt})`}</p>
            <ul style={{ marginTop: 10, paddingLeft: 20 }}>
              {order.items?.map(it => (
                <li key={it.id}>{it.product_name} — {it.quantity} x KES {it.price}</li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
}