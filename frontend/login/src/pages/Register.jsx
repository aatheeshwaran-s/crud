import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser as apiRegisterUser } from '../api/auth';

const Register = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await apiRegisterUser({ username, password });
      navigate("/login", { state: { message: "Account created successfully! Please log in." } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow-sm p-4 w-100" style={{ maxWidth: '400px' }}>
        <h2 className="text-center mb-1">Create Account</h2>
        <p className="text-center text-muted mb-4">Join us and get started</p>
        
        <form onSubmit={handleRegister}>
          {error && <div className="alert alert-danger p-2 mb-3">{error}</div>}
          
          <div className="mb-3">
            <label className="form-label fw-medium">Username</label>
            <input 
              type="text" 
              className="form-control"
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              placeholder="Choose a username" 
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
              placeholder="Create a password" 
              required 
              disabled={loading}
            />
          </div>
          
          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? 'Creating...' : 'Register Account'}
          </button>
        </form>

        <div className="text-center mt-4 pt-3 border-top">
          <p className="mb-0">
            Already have an account? <Link to="/login" className="text-decoration-none">Log in here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
