import { useState, useEffect, useContext } from 'react';
import api from '../api';
import { AuthContext } from '../AuthContext';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    api.get('products/')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  const addToCart = async (productId) => {
    if (!user) {
      alert("Please login first");
      return;
    }
    try {
      await api.post('cart/add/', { product_id: productId, quantity: 1 });
      alert("Added to cart!");
    } catch (err) {
      console.error(err);
      alert("Failed to add to cart");
    }
  };

  return (
    <div>
      <h2>Campus Marketplace</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {products.map(product => (
          <div key={product.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', backgroundColor: '#333', color: 'white' }}>
            <h3>{product.name}</h3>
            <p>KES {product.price}</p>
            <button 
              onClick={() => addToCart(product.id)}
              style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: 'white', color: 'black', border: 'none', borderRadius: '4px' }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}