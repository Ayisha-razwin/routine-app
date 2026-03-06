import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  return (
    <div className="container">
      <h1>About This Application</h1>
      <p>This application showcases routing, navigation, parameterized routes, and clean UI design using React.</p>
      <Link to="/" className="btn">Back to Home</Link>
    </div>
  );
}

export default About;
