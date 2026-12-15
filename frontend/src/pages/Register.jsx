import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import toast from 'react-hot-toast';

export default function Register() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'buyer',
    display_name: '',
    contact_phone: ''
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('users/register/', formData);
      toast.success('Registration successful! Please log in.');
      navigate('/login');
    } catch (err) {
      const data = err.response?.data;
      let message = 'Registration failed. Please try again.';
      if (data) {
        if (typeof data === 'string') message = data;
        else {
          const firstField = Object.keys(data)[0];
          const firstVal = data[firstField];
          message = Array.isArray(firstVal) ? firstVal[0] : String(firstVal);
        }
      }
      toast(message, { icon: '⚠️' });
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto', backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#212529' }}>Create an Account</h2>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ fontSize: '14px', fontWeight: '600', color: '#212529', marginBottom: '5px', display: 'block' }}>
            Full Name <span className="required-asterisk">*</span>
          </label>
          <input type="text" placeholder="e.g. John Doe" value={formData.display_name} onChange={e => setFormData({...formData, display_name: e.target.value})} required style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
        </div>

        <div>
          <label style={{ fontSize: '14px', fontWeight: '600', color: '#212529', marginBottom: '5px', display: 'block' }}>
            Email <span className="required-asterisk">*</span>
          </label>
          <input type="email" placeholder="you@example.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
        </div>

        <div>
          <label style={{ fontSize: '14px', fontWeight: '600', color: '#212529', marginBottom: '5px', display: 'block' }}>
            Password <span className="required-asterisk">*</span>
          </label>
          <input type="password" placeholder="Create a strong password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
        </div>

        <div>
          <label style={{ fontSize: '14px', fontWeight: '600', color: '#212529', marginBottom: '5px', display: 'block' }}>
            Contact Phone (Optional)
          </label>
          <input type="text" placeholder="e.g. 0712345678" value={formData.contact_phone} onChange={e => setFormData({...formData, contact_phone: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
        </div>

        <div>
          <label style={{ fontSize: '14px', fontWeight: '600', color: '#212529', marginBottom: '5px', display: 'block' }}>
            I am a: <span className="required-asterisk">*</span>
          </label>
          <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box' }}>
            <option value="buyer">Buyer (I want to buy items)</option>
            <option value="seller">Seller (I want to sell items)</option>
          </select>
        </div>

        <button type="submit" style={{ padding: '12px', backgroundColor: '#0D6EFD', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', marginTop: '10px' }}>
          Register
        </button>
      </form>
    </div>
  );
}