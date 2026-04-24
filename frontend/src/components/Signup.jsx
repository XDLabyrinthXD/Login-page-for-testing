import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Signup = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState(null);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await res.json();
      
      if (res.ok) {
        login(data.token, data.user);
        navigate('/dashboard');
      } else {
        setError(data.error || 'Signup failed');
      }
    } catch (err) {
      setError('Server error. Please try again later.');
    }
  };

  return (
    <div className="split-layout">
      <div className="split-left">
        <Link to="/" className="auth-logo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="10" height="10" fill="var(--primary-color)" />
            <rect x="14" width="10" height="10" fill="var(--primary-color)" fillOpacity="0.5" />
            <rect y="14" width="10" height="10" fill="var(--primary-color)" fillOpacity="0.5" />
            <rect x="14" y="14" width="10" height="10" fill="var(--primary-color)" />
          </svg>
          TheCubeFactory
        </Link>

        <div className="left-content-wrapper">
          <div className="auth-header">
            <h2>Create an account</h2>
            <p>Join us to get started.</p>
          </div>
          
          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                className="form-control"
                placeholder="Choose a username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                className="form-control"
                placeholder="Create a strong password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength="6"
              />
            </div>

            <button type="submit" className="btn-primary">Sign Up</button>
          </form>
          
          <div className="auth-redirect">
            Already have an account? <Link to="/login">Log in</Link>
          </div>
        </div>
        
        <div className="free-tier-disclaimer">
          <strong>Note:</strong> This project is completely free tier so certain advanced features are limited.
        </div>
      </div>
      <div className="split-right"></div>
    </div>
  );
};

export default Signup;
