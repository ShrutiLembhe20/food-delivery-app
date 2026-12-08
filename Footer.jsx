import React from 'react'
import './Footer.css'
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h3>Food Delivery</h3>
        <p>Delicious food delivered to your doorstep.</p>

        <p className="copyright">
          © {new Date().getFullYear()} Food Delivery. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer