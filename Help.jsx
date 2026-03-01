import React from "react";
import "./Help.css";

const Help = () => {
  return (
    <div className="help-wrapper">

      <h1 className="help-title">Help Center</h1>
      <p className="help-subtitle">We’re here to assist you with anything you need.</p>

      {/* QUICK HELP CARDS */}
      <div className="help-grid">

        <div className="help-box">
          <i className="fas fa-box help-icon"></i>
          <h2>Order Issues</h2>
          <p>Track orders, report missing items, or delivery concerns.</p>
        </div>

        <div className="help-box">
          <i className="fas fa-sync-alt help-icon"></i>
          <h2>Returns & Refunds</h2>
          <p>Learn how to return items or request a refund easily.</p>
        </div>

        <div className="help-box">
          <i className="fas fa-user-shield help-icon"></i>
          <h2>Account & Security</h2>
          <p>Manage your account, login issues, and data security.</p>
        </div>

      </div>

      {/* FAQ SECTION */}
      <div className="faq-section">
        <h2>Frequently Asked Questions</h2>

        <div className="faq-item">
          <h3>How do I track my order?</h3>
          <p>You can track your order from the “My Orders” section in your account dashboard.</p>
        </div>

        <div className="faq-item">
          <h3>What is the return policy?</h3>
          <p>Returns are accepted within 7 days of delivery with full refund applicable.</p>
        </div>

        <div className="faq-item">
          <h3>How can I contact support?</h3>
          <p>Our support team is available 24/7 via chat, call, or email.</p>
        </div>

      </div>

    </div>
  );
};

export default Help;
