import React from "react";
import "./Services.css";

const Services = () => {
  return (
    <div className="services-wrapper">

      <h1 className="services-title-first">Our Services</h1>
      <p className="services-subtitle-first">
        Experience premium features designed for your comfort and convenience.
      </p>

      <div className="services-grid">

        <div className="service-box">
          <i className="fas fa-shipping-fast service-icon"></i>
          <h2>Fast Delivery</h2>
          <p>Lightning fast delivery with real-time tracking across all locations.</p>
        </div>

        <div className="service-box">
          <i className="fas fa-headset service-icon"></i>
          <h2>24/7 Support</h2>
          <p>Our team is always available to help you with all your queries.</p>
        </div>

        <div className="service-box">
          <i className="fas fa-lock service-icon"></i>
          <h2>Secure Payments</h2>
          <p>Highly secure & encrypted payment system for safe transactions.</p>
        </div>

        <div className="service-box">
          <i className="fas fa-shield-alt service-icon"></i>
          <h2>Warranty Protection</h2>
          <p>All products include guaranteed quality and extended warranty.</p>
        </div>

        <div className="service-box">
          <i className="fas fa-box-open service-icon"></i>
          <h2>Easy Returns</h2>
          <p>Hassle-free 7-day return or replacement policy.</p>
        </div>

        <div className="service-box">
          <i className="fas fa-tags service-icon"></i>
          <h2>Exclusive Offers</h2>
          <p>Special discounts & festival offers available for all members.</p>
        </div>

      </div>
    </div>
  );
};

export default Services;
