import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './AuthContext';
import AddProduct from './pages/AddProduct';

// Pages (we'll build these next)
import Login from './pages/Login';
import Register from './pages/Register';
import ProductList from './pages/ProductList';
import Cart from './pages/Cart';
import MyOrders from './pages/MyOrders';

function App() {
  const { user, logout } = useContext(AuthContext);

  return (
    <Router>
      <nav style={{ padding: '10px', background: '#333', color: 'white', display: 'flex', gap: '15px' }}>
        <Link to="/" style={{ color: 'white' }}>Home</Link>
        {user ? (
          <>
            <Link to="/add-product" style={{ color: 'white' }}>Add Product</Link>
            <Link to="/cart" style={{ color: 'white' }}>Cart</Link>
            <Link to="/orders" style={{ color: 'white' }}>My Orders</Link>
            <span style={{ marginLeft: 'auto' }}>Hello, {user.email} ({user.role})</span>
            <button onClick={logout} style={{ color: 'black' }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: 'white', marginLeft: 'auto' }}>Login</Link>
            <Link to="/register" style={{ color: 'white' }}>Register</Link>
          </>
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
        </Routes>
      </div>
    </Router>
  );
}

export default App;