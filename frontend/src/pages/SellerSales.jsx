import { useEffect, useState } from 'react';
import api from '../api';

export default function SellerSales() {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    api
      .get('orders/sales/')
      .then((res) => setSales(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="sales-page">
      <h2 className="sales-title">Sales History</h2>

      {sales.length === 0 ? (
        <p style={{ color: '#6c757d' }}>No sales yet.</p>
      ) : (
        <div className="table-responsive">
          <table className="sales-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Product</th>
                <th>Qty</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Receipt</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {sales.map((s, i) => (
                <tr key={i}>
                  <td>#{s.order_id}</td>
                  <td>{s.product}</td>
                  <td>{s.quantity}</td>
                  <td>KES {s.total}</td>
                  <td>{s.payment_status}</td>
                  <td>{s.receipt || '—'}</td>
                  <td>{new Date(s.date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}