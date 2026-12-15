import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import toast from 'react-hot-toast';
import { AuthContext } from '../AuthContext';

export default function AddProduct() {
  const [formData, setFormData] = useState({
    name: '', description: '', price: '', image: '', category: ''
  });
  const [categories, setCategories] = useState([]);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('products/categories/')
      .then(res => setCategories(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('products/', { ...formData, seller: user.id });
      toast.success('Product added successfully!');
      navigate('/');
    } catch (err) {
      const data = err.response?.data;
      toast(data ? JSON.stringify(data) : 'Failed to add product', { icon: '⚠️' });
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', backgroundColor: 'white', padding: '30px', borderRadius: '10px' }}>
      <h2>Add a New Product</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input placeholder="Product Name" value={formData.name}
          onChange={e => setFormData({...formData, name: e.target.value})} required
          style={{ padding: 10, borderRadius: 5, border: '1px solid #ccc' }} />
        <textarea placeholder="Description" value={formData.description}
          onChange={e => setFormData({...formData, description: e.target.value})} required
          style={{ padding: 10, borderRadius: 5, border: '1px solid #ccc' }} />
        <input type="number" placeholder="Price (KES)" value={formData.price}
          onChange={e => setFormData({...formData, price: e.target.value})} required
          style={{ padding: 10, borderRadius: 5, border: '1px solid #ccc' }} />
        <input type="url" placeholder="Image URL" value={formData.image}
          onChange={e => setFormData({...formData, image: e.target.value})}
          style={{ padding: 10, borderRadius: 5, border: '1px solid #ccc' }} />

        <select value={formData.category}
          onChange={e => setFormData({...formData, category: e.target.value})} required
          style={{ padding: 10, borderRadius: 5, border: '1px solid #ccc' }}>
          <option value="">Select Category</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        <button type="submit" style={{ padding: 12, backgroundColor: '#0D6EFD', color: 'white', border: 'none', borderRadius: 6, fontWeight: 'bold' }}>
          Add Product
        </button>
      </form>
    </div>
  );
}