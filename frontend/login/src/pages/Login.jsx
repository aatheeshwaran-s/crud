import { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loginUser as apiLoginUser } from '../api/auth';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const successMessage = location.state?.message;
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const data = await apiLoginUser({ username, password });
      login(data);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow-sm p-4 w-100" style={{ maxWidth: '400px' }}>
        <h2 className="text-center mb-1">Welcome Back</h2>
        <p className="text-center text-muted mb-4">Log in to access your dashboard</p>
        
        <form onSubmit={handleLogin}>
          {successMessage && <div className="alert alert-success p-2 mb-3">{successMessage}</div>}
          {error && <div className="alert alert-danger p-2 mb-3">{error}</div>}
          
          <div className="mb-3">
            <label className="form-label fw-medium">Username</label>
            <input 
              type="text" 
              className="form-control"
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              placeholder="Enter your username" 
              required 
              disabled={loading}
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-medium">Password</label>
            <input 
              type="password" 
              className="form-control"
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="••••••••" 
              required 
              disabled={loading}
            />
          </div>
          
          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? 'Logging in...' : 'Log in'}
          </button>
        </form>

        <div className="text-center mt-4 pt-3 border-top">
          <p className="mb-0">
            Don't have an account? <Link to="/register" className="text-decoration-none">Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
