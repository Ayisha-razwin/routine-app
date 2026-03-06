import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container">
      <h1>User Management System</h1>
      <p>
        Browse users, explore detailed profiles, and navigate seamlessly
        between pages using dynamic routing.
      </p>

      <div className="button-group">
        <Link to="/users" className="btn">
          View Users
        </Link>
        <Link to="/about" className="btn secondary">
          About This App
        </Link>
      </div>
    </div>
  );
}

export default Home;
