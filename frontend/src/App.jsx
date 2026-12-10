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

// Reusable NavLink component with guaranteed hover effect
function NavLink({ to, children }) {
  const [hover, setHover] = useState(false);
  
  return (
    <Link 
      to={to} 
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ 
        color: hover ? '#ffffff' : '#cbd5e1',
        backgroundColor: hover ? '#334155' : 'transparent',
        padding: '8px 16px',
        borderRadius: '6px',
        fontWeight: '500',
        textDecoration: 'none',
        transition: 'all 0.2s ease-in-out'
      }}
    >
      {children}
    </Link>
  );
}

function App() {
  const { user, logout } = useContext(AuthContext);

  return (
    <Router>
      <nav style={{ 
        padding: '12px 30px', 
        background: '#1E293B', 
        color: 'white', 
        display: 'flex', 
        gap: '10px', 
        alignItems: 'center', 
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        flexWrap: 'wrap'
      }}>
        <Link to="/" style={{ color: 'white', fontWeight: 'bold', fontSize: '20px', marginRight: '20px', textDecoration: 'none' }}>
          Campus Market
        </Link>
        
        <NavLink to="/">Home</NavLink>
        
        {user ? (
          <>
            <NavLink to="/cart">Cart</NavLink>
            <NavLink to="/orders">My Orders</NavLink>
            <NavLink to="/add-product">Add Product</NavLink>
            <NavLink to="/dashboard">Dashboard</NavLink>
            
            <div style={{ marginLeft: 'auto', display: 'flex', gap: '15px', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', color: '#94a3b8' }}>{user.email}</span>
              <button onClick={logout} style={{ padding: '8px 16px', backgroundColor: 'transparent', color: '#ef4444', border: '1px solid #ef4444', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', transition: 'all 0.2s' }}>
                Logout
              </button>
            </div>
          </>
        ) : (
          <div style={{ marginLeft: 'auto', display: 'flex', gap: '10px' }}>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </div>
        )}
      </nav>

      <div style={{ padding: '20px' }}>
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