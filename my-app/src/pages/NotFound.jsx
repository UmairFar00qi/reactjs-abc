import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container-fluid d-flex justify-content-center align-items-center" style={{ height: "100vh", backgroundColor: "#f8f9fa" }}>
      <div className="row text-center">
        <div className="col-12">
          <h1 style={{ fontSize: "100px", color: "#343a40" }}>404</h1>
          <h2 style={{ color: "#6c757d" }}>Oops! Page Not Found</h2>
          <p className="lead" style={{ color: "#6c757d" }}>
            Sorry, the page you are looking for does not exist or has been moved.
          </p>
          <Link to="/" className="btn btn-primary btn-lg">Go Back Home</Link>
      
        </div>
      </div>
    </div>
  );
};

export default NotFound;
