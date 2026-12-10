import { useState, useEffect, useContext } from 'react';
import api from '../api';
import { AuthContext } from '../AuthContext';
import toast from 'react-hot-toast';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    api.get('products/')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  const addToCart = async (productId) => {
    if (!user) return toast.error("Please login first");
    
    try {
      await api.post('cart/add/', { product_id: productId, quantity: 1 });
      toast.success("Added to cart!");
    } catch (err) {
      toast.error("Failed to add to cart");
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' }}>
      <h2 style={{ color: '#212529', marginBottom: '20px' }}>Campus Marketplace</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' }}>
        {products.map(product => (
          <div key={product.id} style={{ 
            border: '1px solid #e9ecef', 
            borderRadius: '10px', 
            backgroundColor: '#ffffff',
            overflow: 'hidden',
            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
            display: 'flex',
            flexDirection: 'column'
          }}>
            {/* Image Section */}
            <div style={{ height: '200px', backgroundColor: '#f8f9fa', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {product.image ? (
                <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <span style={{ color: '#adb5bd' }}>No Image Provided</span>
              )}
            </div>

            {/* Details Section */}
            <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ margin: '0 0 5px 0', color: '#212529', fontSize: '18px' }}>{product.name}</h3>
              
              {/* NEW: Seller Info Section */}
              <p style={{ fontSize: '12px', color: '#6c757d', marginBottom: '10px', marginTop: 0 }}>
                Sold by: <strong>{product.seller_name || 'Verified Seller'}</strong>
                {product.seller_phone && ` | Contact: ${product.seller_phone}`}
              </p>

              <p style={{ color: '#6c757d', fontSize: '14px', flex: 1, marginBottom: '15px' }}>{product.description}</p>
              <p style={{ fontWeight: '700', fontSize: '20px', color: '#212529', margin: '0 0 15px 0' }}>KES {product.price}</p>
              
              <button 
                onClick={() => addToCart(product.id)}
                style={{ 
                  padding: '12px', 
                  backgroundColor: '#198754', // Professional Green
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '6px', 
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '15px',
                  transition: 'background-color 0.2s'
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}