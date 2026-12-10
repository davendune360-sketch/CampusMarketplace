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
    <div>
      <h2>My Orders</h2>
      {orders.length === 0 ? <p>No orders yet.</p> : (
        <ul>
          {orders.map(order => (
            <li key={order.id} style={{ marginBottom: '10px' }}>
              Order #{order.id} - Total: KES {order.total_amount} - Status: <strong>{order.status}</strong>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}