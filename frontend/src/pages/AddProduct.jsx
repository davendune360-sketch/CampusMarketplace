import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import toast from 'react-hot-toast';
import { AuthContext } from '../AuthContext'; // Import AuthContext

export default function AddProduct() {
  const [formData, setFormData] = useState({ 
    name: '', 
    description: '', 
    price: '', 
    image: '' 
  });
  const { user } = useContext(AuthContext); // Get the logged-in user
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Attach the seller ID to the data we send to Django
      const payload = {
        ...formData,
        seller: user.id 
      };

      await api.post('products/', payload);
      toast.success("Product added successfully!");
      navigate('/');
    } catch (err) {
     const data = err.response?.data;
let message = 'Could not add product. Please check the form and try again.';
if (data) {
  if (typeof data === 'string') message = data;
  else if (data.detail) message = data.detail;
  else {
    // Django field errors look like {"field": ["msg"]}
    const firstField = Object.keys(data)[0];
    const firstVal = data[firstField];
    const text = Array.isArray(firstVal) ? firstVal[0] : firstVal;
    message = text || message;
  }
}
toast(message, { icon: '⚠️' });
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
      <h2 style={{ color: '#212529', marginTop: 0 }}>Add a New Product</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input type="text" placeholder="Product Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
        <textarea placeholder="Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', minHeight: '80px' }} />
        <input type="number" placeholder="Price (KES)" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
        <input type="url" placeholder="Image URL (e.g., https://example.com/laptop.jpg)" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
        
        <button type="submit" style={{ padding: '12px', backgroundColor: '#0D6EFD', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}>
          Add Product
        </button>
      </form>
    </div>
  );
}