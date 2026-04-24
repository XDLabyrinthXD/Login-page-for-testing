import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from './Navbar';

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <>
      <Navbar />
      <div className="dashboard-container">
        <div className="dashboard-card">
          <h1 style={{ marginBottom: '1rem', color: 'var(--text-dark)' }}>Welcome, {user?.username}!</h1>
          <p style={{ color: 'var(--text-light)', lineHeight: 1.6 }}>You have successfully authenticated and are viewing protected content.</p>
          
          <div style={{ marginTop: '2rem', padding: '1.5rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem', border: '1px solid #e5e7eb' }}>
            <h3 style={{ marginBottom: '1rem' }}>Your Profile Detail</h3>
            <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}><strong>Email:</strong> {user?.email}</li>
              <li style={{ marginBottom: '0.5rem' }}><strong>User ID:</strong> {user?.id || user?._id}</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
