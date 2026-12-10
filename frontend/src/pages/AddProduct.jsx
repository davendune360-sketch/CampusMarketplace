import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function AddProduct() {
  const [formData, setFormData] = useState({ name: '', description: '', price: '', is_available: true });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('products/', formData);
      alert("Product added successfully!");
      navigate('/');
       } catch (err) {
      // Print the exact Django error
      if (err.response && err.response.data) {
        alert("Error: " + JSON.stringify(err.response.data));
      } else {
        alert("Network Error: " + err.message);
      }
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h2>Add a New Product</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input type="text" placeholder="Product Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
        <textarea placeholder="Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required />
        <input type="number" placeholder="Price (KES)" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required />
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}