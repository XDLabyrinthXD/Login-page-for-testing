import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useGoogleLogin } from '@react-oauth/google';

const Login = () => {
  const [formData, setFormData] = useState({ identifier: '', password: '' });
  const [error, setError] = useState(null);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        const res = await fetch(`${API_URL}/api/auth/google`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ access_token: tokenResponse.access_token })
        });
        const data = await res.json();
        if (res.ok) {
          login(data.token, data.user);
          navigate('/dashboard');
        } else {
          setError(data.error || 'Google Login failed');
        }
      } catch (err) {
        setError('Server error during Google Login');
      }
    },
    onError: () => {
      setError('Google Login was unsuccessful');
    }
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await res.json();
      
      if (res.ok) {
        login(data.token, data.user);
        navigate('/dashboard');
      } else {
        setError(data.error || 'Login failed');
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
            <h2>Welcome back</h2>
            <p>Please enter your details to sign in.</p>
          </div>
          
          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="identifier">Email address</label>
              <input
                type="text"
                id="identifier"
                name="identifier"
                className="form-control"
                placeholder="Enter your email"
                value={formData.identifier}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <label htmlFor="password" style={{ marginBottom: 0 }}>Password</label>
                <Link to="/forgot-password" style={{ fontSize: '0.875rem', color: 'var(--primary-color)', textDecoration: 'none', fontWeight: '500' }}>Forgot password?</Link>
              </div>
              <input
                type="password"
                id="password"
                name="password"
                className="form-control"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group" style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
              <input type="checkbox" id="remember" style={{ marginRight: '0.5rem', cursor: 'pointer' }} />
              <label htmlFor="remember" style={{ marginBottom: 0, cursor: 'pointer' }}>Remember for 30 days</label>
            </div>

            <button type="submit" className="btn-primary">Sign In</button>
            <button type="button" className="btn-google" onClick={() => googleLogin()}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Sign in with Google
            </button>
          </form>
          
          <div className="auth-redirect">
            Don't have an account? <Link to="/signup">Sign up</Link>
          </div>
        </div>
        
        <div className="free-tier-disclaimer">
          <strong>Note:</strong> This project is completely free tier so the forgot password/Google sign in features are only a UI simulation on how they will behave. Supported natively soon.
        </div>
      </div>
      <div className="split-right"></div>
    </div>
  );
};

export default Login;
