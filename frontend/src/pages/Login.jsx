import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../AuthContext';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      toast.success('Logged in successfully!');
      navigate('/');
    } catch (err) {
      toast('Invalid email or password.', { icon: '⚠️' });
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">CM</div>
          <h2 className="login-title">Welcome back</h2>
          <p className="login-subtitle">Sign in to your CampusMarket account</p>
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

          <label className="login-label">
            Password <span className="required-asterisk">*</span>
          </label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="login-input"
          />

          <div style={{ textAlign: 'right', marginTop: '4px' }}>
            <Link
              to="/forgot-password"
              style={{ fontSize: '13px', color: '#2563EB', textDecoration: 'none' }}
            >
              Forgot password?
            </Link>
          </div>

          <button type="submit" className="login-button">
            Sign In
          </button>
        </form>

        <p className="login-footer">
          Don't have an account?{' '}
          <Link to="/register" className="login-link">Register here</Link>
        </p>
      </div>
    </div>
  );
}