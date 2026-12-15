import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useContext, useState } from 'react';
import { AuthContext } from './AuthContext';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import ProductList from './pages/ProductList';
import Cart from './pages/Cart';
import MyOrders from './pages/MyOrders';
import AddProduct from './pages/AddProduct';
import SellerDashboard from './pages/SellerDashboard';

function App() {
  const { user, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <Router>
      <nav className="navbar">
        <Link to="/" className="nav-brand" onClick={closeMenu}>
          Campus<span>Market</span>
        </Link>

        {/* Desktop Links */}
        <div className="nav-links desktop-only">
          <Link to="/" className="nav-link">Home</Link>
          {user && (
            <>
              <Link to="/cart" className="nav-link">Cart</Link>
              <Link to="/orders" className="nav-link">My Orders</Link>
              <Link to="/add-product" className="nav-link">Add Product</Link>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
            </>
          )}
        </div>

        {/* Desktop User Section */}
        <div className="nav-user-section desktop-only">
          {user ? (
            <>
              <span className="nav-user-email">{user.email}</span>
              <button onClick={logout} className="nav-btn-logout">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-link" style={{ backgroundColor: '#2563EB', color: 'white' }}>Register</Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger Button (3 lines) */}
        <button
          className="hamburger-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
        </button>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <div className="mobile-menu">
            <Link to="/" className="mobile-link" onClick={closeMenu}>Home</Link>
            {user ? (
              <>
                <Link to="/cart" className="mobile-link" onClick={closeMenu}>Cart</Link>
                <Link to="/orders" className="mobile-link" onClick={closeMenu}>My Orders</Link>
                <Link to="/add-product" className="mobile-link" onClick={closeMenu}>Add Product</Link>
                <Link to="/dashboard" className="mobile-link" onClick={closeMenu}>Dashboard</Link>
                <div className="mobile-user-info">{user.email}</div>
                <button
                  onClick={() => { logout(); closeMenu(); }}
                  className="mobile-logout-btn"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="mobile-link" onClick={closeMenu}>Login</Link>
                <Link to="/register" className="mobile-link mobile-register-btn" onClick={closeMenu}>Register</Link>
              </>
            )}
          </div>
        )}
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
        </Routes>
      </div>
    </Router>
  );
}

export default App;