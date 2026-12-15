import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import toast from 'react-hot-toast';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('users/password-reset/', { email });
      setSent(true);
      toast.success('If an account exists, a reset link has been sent.');
    } catch (err) {
      toast('Something went wrong. Please try again.', { icon: '⚠️' });
    }
  };

  if (sent) {
    return (
      <div className="login-page">
        <div className="login-card" style={{ textAlign: 'center' }}>
          <h2 className="login-title">Check your email</h2>
          <p className="login-subtitle" style={{ marginTop: 12 }}>
            We've sent a password reset link to <strong>{email}</strong>.
          </p>
          <Link to="/login" className="login-link" style={{ display: 'inline-block', marginTop: 20 }}>
            Back to login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">CM</div>
          <h2 className="login-title">Forgot password?</h2>
          <p className="login-subtitle">Enter your email and we'll send you a reset link.</p>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <label className="login-label">
            Email <span className="required-asterisk">*</span>
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="login-input"
          />
          <button type="submit" className="login-button">Send Reset Link</button>
        </form>
        <p className="login-footer">
          Remembered it? <Link to="/login" className="login-link">Back to login</Link>
        </p>
      </div>
    </div>
  );
}