import React from "react";
import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero">

      {/* Background Video */}
      <video className="hero-video" autoPlay loop muted playsInline>
        <source src="/images/mainvedio.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="overlay"></div>

      {/* Text Content */}
      <div className="hero-content">
        <h1>Welcome to E-Shop</h1>
        <p>Best products at the best prices.</p>
        <link rel="stylesheet" href="Products.jsx" />
        <button className="hero-btn">Shop Now</button>
      </div>

    </section>
  );
};

export default HeroSection;
