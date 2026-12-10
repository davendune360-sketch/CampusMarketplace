import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Register() {
  const [formData, setFormData] = useState({ 
    email: '', 
    password: '', 
    role: 'buyer'
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('users/register/', formData);
      alert("Registration successful! Redirecting to login...");
      navigate('/login');
    } catch (err) {
      // THIS WILL SHOW US THE EXACT ERROR
      if (err.response && err.response.data) {
        alert("Django Error: " + JSON.stringify(err.response.data));
      } else {
        alert("Network Error: " + err.message);
      }
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input type="email" placeholder="Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
        <input type="password" placeholder="Password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required />
        
        <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
          <option value="buyer">Buyer</option>
          <option value="seller">Seller</option>
        </select>
        
        <button type="submit">Register</button>
      </form>
    </div>
  );
}