import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="not-found-container">
      <h1>404</h1>
      <p>The page you are looking for could not be found.</p>
      <div className="not-found-actions">
        <Link to="/" className="not-found-btn">Return Home</Link>
        <Link to="/shop" className="not-found-btn secondary">Explore Collection</Link>
      </div>
    </div>
  );
};

export default NotFound;
