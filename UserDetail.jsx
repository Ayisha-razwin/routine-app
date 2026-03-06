import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import users from '../usersData';

function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = users.find(u => u.id === parseInt(id));

  if (!user) return <div className="container"><h2>User Not Found</h2></div>;

  return (
    <div className="container">
      <div className="detail-card">
        <h2>{user.name}</h2>
        <p><strong>Email:</strong> {user.email}</p>
        <button className="btn" onClick={() => navigate('/users')}>Go Back</button>
      </div>
    </div>
  );
}

export default UserDetail;
