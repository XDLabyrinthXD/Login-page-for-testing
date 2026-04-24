import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h1>Welcome, {user?.username}!</h1>
        <p>You have successfully authenticated and are viewing protected content.</p>
        
        <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem', border: '1px solid #e5e7eb' }}>
          <h3>Your Profile Detail</h3>
          <ul style={{ listStyleType: 'none', paddingLeft: 0, marginTop: '1rem' }}>
            <li style={{ marginBottom: '0.5rem' }}><strong>Email:</strong> {user?.email}</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>User ID:</strong> {user?.id || user?._id}</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
