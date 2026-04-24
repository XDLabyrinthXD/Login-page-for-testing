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
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Reset Password</h2>
        <p className="subtitle">Enter your email and we'll send you a reset link.</p>
        
        {error && <div className="error-message">{error}</div>}
        {message && <div style={{ backgroundColor: '#dcfce7', color: '#166534', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem', fontSize: '0.875rem', border: '1px solid #bbf7d0', textAlign: 'center' }}>{message}</div>}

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
        
        <div className="auth-redirect" style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          Remembered it? <Link to="/login" style={{ color: 'var(--primary-color)', fontWeight: 600, textDecoration: 'none' }}>Back to login</Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
