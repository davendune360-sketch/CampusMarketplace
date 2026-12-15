import { useEffect, useState } from 'react';
import api from '../api';

export default function SellerSales() {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    api.get('orders/sales/')
      .then(res => setSales(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '30px 20px' }}>
      <h2 style={{ color: '#212529' }}>Sales History</h2>
      {sales.length === 0 ? (
        <p style={{ color: '#6c757d' }}>No sales yet.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#fff', borderRadius: 10, overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <thead>
            <tr style={{ backgroundColor: '#1E293B', color: 'white', textAlign: 'left' }}>
              <th style={{ padding: 12 }}>Order</th>
              <th style={{ padding: 12 }}>Product</th>
              <th style={{ padding: 12 }}>Qty</th>
              <th style={{ padding: 12 }}>Total</th>
              <th style={{ padding: 12 }}>Payment</th>
              <th style={{ padding: 12 }}>Receipt</th>
              <th style={{ padding: 12 }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((s, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #eef0f3' }}>
                <td style={{ padding: 12 }}>#{s.order_id}</td>
                <td style={{ padding: 12 }}>{s.product}</td>
                <td style={{ padding: 12 }}>{s.quantity}</td>
                <td style={{ padding: 12 }}>KES {s.total}</td>
                <td style={{ padding: 12 }}>{s.payment_status}</td>
                <td style={{ padding: 12 }}>{s.receipt || '—'}</td>
                <td style={{ padding: 12 }}>{new Date(s.date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}