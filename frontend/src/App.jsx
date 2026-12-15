import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useContext, useState, useRef, useEffect } from 'react';
import { AuthContext } from './AuthContext';

import Login from './pages/Login';
import Register from './pages/Register';
import ProductList from './pages/ProductList';
import Cart from './pages/Cart';
import MyOrders from './pages/MyOrders';
import AddProduct from './pages/AddProduct';
import SellerDashboard from './pages/SellerDashboard';
import SellerSales from './pages/SellerSales';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';

function App() {
  const { user, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <Router>
      <nav className="navbar">
        <Link to="/" className="nav-brand" onClick={closeMenu}>
          Campus<span>Market</span>
        </Link>

        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          {user && (
            <>
              <Link to="/cart" className="nav-link">Cart</Link>
              <Link to="/orders" className="nav-link">My Orders</Link>
              <Link to="/add-product" className="nav-link">Add Product</Link>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              <Link to="/sales" className="nav-link">Sales</Link>
            </>
          )}
        </div>

        <div className="nav-user-section">
          {user ? (
            <>
              <span className="nav-user-email">{user.email}</span>
              <button onClick={logout} className="nav-btn-logout">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link
                to="/register"
                className="nav-link"
                style={{ backgroundColor: '#2563EB', color: 'white' }}
              >
                Register
              </Link>
            </>
          )}
        </div>

        <div className="menu-container" ref={menuRef}>
          <button
            className="hamburger-btn"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(!menuOpen);
            }}
            aria-label="Toggle menu"
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>

          {menuOpen && (
            <div className="mobile-menu">
              <Link to="/" className="mobile-link" onClick={closeMenu}>Home</Link>
              {user ? (
                <>
                  <Link to="/cart" className="mobile-link" onClick={closeMenu}>Cart</Link>
                  <Link to="/orders" className="mobile-link" onClick={closeMenu}>My Orders</Link>
                  <Link to="/add-product" className="mobile-link" onClick={closeMenu}>Add Product</Link>
                  <Link to="/dashboard" className="mobile-link" onClick={closeMenu}>Dashboard</Link>
                  <Link to="/sales" className="mobile-link" onClick={closeMenu}>Sales</Link>
                  <div className="mobile-user-info">{user.email}</div>
                  <button
                    onClick={() => {
                      logout();
                      closeMenu();
                    }}
                    className="mobile-logout-btn"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="mobile-link" onClick={closeMenu}>Login</Link>
                  <Link
                    to="/register"
                    className="mobile-link mobile-register-btn"
                    onClick={closeMenu}
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
      </nav>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' }}>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<MyOrders />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/dashboard" element={<SellerDashboard />} />
          <Route path="/sales" element={<SellerSales />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:uid/:token" element={<ResetPassword />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;