import { useState, useEffect, useContext } from 'react';
import api from '../api';
import { AuthContext } from '../AuthContext';
import toast from 'react-hot-toast';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    api.get('products/').then(res => setProducts(res.data));
    api.get('products/categories/').then(res => setCategories(res.data));
  }, []);

  const filtered = selectedCategory
    ? products.filter(p => String(p.category) === selectedCategory)
    : products;

  const addToCart = async (productId) => {
    if (!user) return toast('Please login first.', { icon: '⚠️' });
    try {
      await api.post('cart/add/', { product_id: productId, quantity: 1 });
      toast.success('Added to cart!');
    } catch (err) {
      toast('Could not add to cart', { icon: '⚠️' });
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h2 style={{ color: '#212529', margin: 0 }}>Campus Marketplace</h2>
        <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}
          style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #ccc' }}>
          <option value="">All Categories</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' }}>
        {filtered.map(product => (
          <div key={product.id} style={{ border: '1px solid #e9ecef', borderRadius: 10, backgroundColor: '#fff', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <div style={{ height: 200, backgroundColor: '#f8f9fa' }}>
              {product.image ? <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <div style={{ textAlign: 'center', lineHeight: '200px', color: '#adb5bd' }}>No Image</div>}
            </div>
            <div style={{ padding: 20 }}>
              <h3 style={{ margin: '0 0 5px', fontSize: 18 }}>{product.name}</h3>
              {product.category_name && <span style={{ fontSize: 12, color: '#10B981', fontWeight: 600 }}>{product.category_name}</span>}
              <p style={{ fontSize: 12, color: '#6c757d', marginBottom: 10 }}>
                Sold by: <strong>{product.seller_name || 'Verified Seller'}</strong>
                {product.seller_phone && ` | ${product.seller_phone}`}
              </p>
              <p style={{ color: '#6c757d', fontSize: 14, marginBottom: 15 }}>{product.description}</p>
              <p style={{ fontWeight: 700, fontSize: 20, margin: '0 0 15px' }}>KES {product.price}</p>
              <button onClick={() => addToCart(product.id)} style={{ width: '100%', padding: 12, backgroundColor: '#198754', color: '#fff', border: 'none', borderRadius: 6, fontWeight: 600, cursor: 'pointer' }}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}