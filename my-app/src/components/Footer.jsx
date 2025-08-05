import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h5>About Us</h5>
            <p>
              We are committed to delivering excellent services to our clients and ensuring the highest level of satisfaction.
            </p>
          </div>
          <div className="col-md-4 text-center">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/about" className="text-white">About Us</a></li>
              <li><a href="/services" className="text-white">Services</a></li>
              <li><a href="/contact" className="text-white">Contact</a></li>
            </ul>
          </div>
          <div className="col-md-4 text-end">
            <h5>Follow Us</h5>
            <a href="https://facebook.com" className="text-white me-3">Facebook</a>
            <a href="https://twitter.com" className="text-white me-3">Twitter</a>
            <a href="https://linkedin.com" className="text-white me-3">LinkedIn</a>
          </div>
        </div>
        <div className="row mt-4">
          <div className="col-12 text-center">
            <p>&copy; 2025 Your Company. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
