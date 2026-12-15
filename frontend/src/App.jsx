import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useContext, useState, useEffect } from 'react';
import { AuthContext } from './AuthContext';

import Login from './pages/Login';
import Register from './pages/Register';
import ProductList from './pages/ProductList';
import Cart from './pages/Cart';
import MyOrders from './pages/MyOrders';
import AddProduct from './pages/AddProduct';
import SellerDashboard from './pages/SellerDashboard';

function App() {
  const { user, logout } = useContext(AuthContext);
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    // Only run on small screens (phone / tablet)
    const isMobileOrTablet = () => window.innerWidth <= 1024;

    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      if (!isMobileOrTablet()) {
        setIsCollapsed(false);
        return;
      }

      const currentY = window.scrollY;
      if (currentY > lastScrollY && currentY > 50) {
        // Scrolling DOWN → collapse
        setIsCollapsed(true);
      } else if (currentY < lastScrollY) {
        // Scrolling UP → expand
        setIsCollapsed(false);
      }
      lastScrollY = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Router>
      <nav className={`navbar ${isCollapsed ? 'navbar-collapsed' : ''}`}>
        <Link to="/" className="nav-brand">
          Campus<span>Market</span>
        </Link>

        {/* Everything below the logo hides when collapsed on mobile */}
        <div className="nav-links">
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

        <div className="nav-user-section">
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