import { useState } from 'react';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!email) {
      setError('Please enter your email address.');
      return;
    }

    // In a real application, you would send an API request to your backend here
    // to trigger the actual password reset email logic using SendGrid, Nodemailer, etc.
    
    // Simulating API call success for the UI implementation:
    setTimeout(() => {
      setMessage('If an account matches that email, a password reset link has been sent to it!');
      setEmail('');
    }, 600);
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
            <h2>Reset Password</h2>
            <p>Enter your email and we'll send you a reset link.</p>
          </div>
          
          {error && <div className="error-message">{error}</div>}
          {message && <div style={{ backgroundColor: '#dcfce7', color: '#166534', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1.5rem', fontSize: '0.875rem', border: '1px solid #bbf7d0', textAlign: 'center' }}>{message}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <button type="submit" className="btn-primary">Send Reset Link</button>
          </form>
          
          <div className="auth-redirect">
            Remembered it? <Link to="/login">Back to login</Link>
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

export default ForgotPassword;
