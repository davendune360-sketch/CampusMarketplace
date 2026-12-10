import { useState, useEffect, useContext } from 'react';
import api from '../api';
import { AuthContext } from '../AuthContext';

export default function SellerDashboard() {
  const [myProducts, setMyProducts] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    // Fetch all products and filter by the logged-in seller
    api.get('products/')
      .then(res => {
        const mine = res.data.filter(p => p.seller === user.id || p.seller?.id === user.id);
        setMyProducts(mine);
      })
      .catch(err => console.error(err));
  }, [user]);

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await api.delete(`products/${id}/`);
      setMyProducts(myProducts.filter(p => p.id !== id));
    } catch (err) {
      alert("Failed to delete product.");
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '30px 20px' }}>
      <h2 style={{ color: '#212529' }}>Seller Dashboard</h2>
      <p style={{ color: '#6c757d', marginBottom: '20px' }}>Manage your inventory here.</p>

      {myProducts.length === 0 ? (
        <div style={{ padding: '30px', backgroundColor: '#fff', borderRadius: '10px', textAlign: 'center', border: '1px solid #e9ecef' }}>
          <p>You haven't listed any products yet.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
          {myProducts.map(product => (
            <div key={product.id} style={{ border: '1px solid #e9ecef', borderRadius: '8px', padding: '15px', backgroundColor: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>{product.name}</h3>
              <p style={{ color: '#198754', fontWeight: 'bold' }}>KES {product.price}</p>
              <button 
                onClick={() => deleteProduct(product.id)}
                style={{ width: '100%', padding: '8px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' }}
              >
                Delete Listing
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}