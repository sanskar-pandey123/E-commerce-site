import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h3>E-Shop</h3>
          <p>Your trusted online store for the best products.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <a href="/">Home</a>
          <a href="/products">Products</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </div>

        <div className="footer-section">
          <h4>Support</h4>
          <a href="/help">Help Center</a>
          <a href="/services">Services</a>
          <a href="/terms">Terms & Conditions</a>
          <a href="/privacy">Privacy Policy</a>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <p className="social">
            <a href="https://www.instagram.com/sanskar_pandey42?igsh=MTA1dmQwOWNxcHNsdg%3D%3D&utm_source=qr">Instagram</a>
            <a href="https://x.com/sanskar_pandey1?s=11">Twitter</a>
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2025 E-Shop. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
