import React from 'react';
import { Link } from 'react-router-dom';
import users from '../usersData';

function Users() {
  return (
    <div className="container">
      <h1>Users List</h1>
      <div className="card-grid">
        {users.map(user => (
          <div key={user.id} className="user-card">
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <Link to={`/users/${user.id}`} className="btn small">View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Users;
