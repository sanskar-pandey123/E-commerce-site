// src/pages/Contact.jsx
import React, { useState } from "react";
import axios from "axios";
import "./Contact.css";

const Contact = () => {
  // ---------------- STATE ----------------
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  // ---------------- HANDLE INPUT CHANGE ----------------
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ---------------- FORM SUBMIT ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/contact", formData);

      if (res.data.success) {
        setStatus("Message sent successfully! ✅");

        // Reset Form
        setFormData({
          name: "",
          email: "",
          message: ""
        });
      } else {
        setStatus("Failed to send message ❌");
      }
    } catch (error) {
      setStatus("Server Error! Try again later ❌");
    }
  };

  return (
    <div className="contact-wrapper">

      <h1 className="contact-title">Contact Us</h1>
      <p className="contact-subtitle">
        Have questions? We’re here to help you anytime.
      </p>

      <div className="contact-container">

        {/* LEFT SIDE — FORM */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send Us a Message</h2>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="input-box"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="input-box"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            className="input-box textarea"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button className="contact-btn" type="submit">
            Send Message
          </button>

          {/* STATUS MESSAGE */}
          {status && <p className="form-status">{status}</p>}
        </form>

        {/* RIGHT SIDE — INFO */}
        <div className="contact-info">

          <div className="info-box">
            <i className="fas fa-map-marker-alt info-icon"></i>
            <h3>Our Address</h3>
            <p>Satna, Madhya Pradesh, India</p>
          </div>

          <div className="info-box">
            <i className="fas fa-phone info-icon"></i>
            <h3>Phone</h3>
            <p>+91 9752179918</p>
          </div>

          <div className="info-box">
            <i className="fas fa-envelope info-icon"></i>
            <h3>Email</h3>
            <p>sanskar.pandey7766@gmail.com</p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Contact;
