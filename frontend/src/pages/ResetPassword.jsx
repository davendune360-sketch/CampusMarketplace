import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api';
import toast from 'react-hot-toast';

export default function ResetPassword() {
  const { uid, token } = useParams();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      return toast('Passwords do not match.', { icon: '⚠️' });
    }
    try {
      await api.post('users/password-reset/confirm/', {
        uid,
        token,
        new_password: password,
      });
      toast.success('Password reset successful! Please log in.');
      navigate('/login');
    } catch (err) {
      const data = err.response?.data;
      const message = data?.error || data?.detail || 'Reset failed. The link may be expired.';
      toast(message, { icon: '⚠️' });
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">CM</div>
          <h2 className="login-title">Reset your password</h2>
          <p className="login-subtitle">Enter a new password for your account.</p>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <label className="login-label">
            New Password <span className="required-asterisk">*</span>
          </label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="login-input"
          />
          <label className="login-label">
            Confirm Password <span className="required-asterisk">*</span>
          </label>
          <input
            type="password"
            placeholder="••••••••"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
            className="login-input"
          />
          <button type="submit" className="login-button">Reset Password</button>
        </form>
        <p className="login-footer">
          <Link to="/login" className="login-link">Back to login</Link>
        </p>
      </div>
    </div>
  );
}