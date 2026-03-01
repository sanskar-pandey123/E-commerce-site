import React, { useState } from "react";
import "./About.css";

const About = () => {
  const [activeCard, setActiveCard] = useState(null); // For modal

  const cardData = [
    {
      id: 1,
      title: "Who We Are",
      img: "/images/about-team.jpg",
      desc: `E-Shop is a modern, fast, and secure shopping platform with a mission 
      to provide customers the best online shopping experience with genuine products.`,
    },
    {
      id: 2,
      title: "Our Vision",
      img: "/images/about-vision.jpg",
      desc: `Our vision is to become India’s most reliable online marketplace with 
      customer satisfaction as our highest priority.`,
    },
    {
      id: 3,
      title: "Why Choose Us?",
      img: "/images/about-quality.jpg",
      desc: (
        <ul>
          <li>✔ Fast & Safe Delivery</li>
          <li>✔ Affordable Prices</li>
          <li>✔ 100% Quality Checked Products</li>
          <li>✔ 24/7 Customer Support</li>
        </ul>
      ),
    },
  ];

  return (
    <div className={`about-wrapper ${activeCard ? "blur-background" : ""}`}>

      {/* ----- Banner ----- */}
      <div className="about-banner">
        <div className="banner-text">
          <h1>Welcome to E-Shop</h1>
          <p>Your trusted online marketplace for quality and affordable products.</p>
        </div>
      </div>

      {/* ----- About Cards ----- */}
      <div className="about-content">
        {cardData.map((card) => (
          <div
            key={card.id}
            className="about-card"
            onClick={() => setActiveCard(card)}
          >
            <img src={card.img} className="about-img" alt={card.title} />
            <h2>{card.title}</h2>
            <p>{typeof card.desc === "string" ? card.desc : ""}</p>

            {typeof card.desc !== "string" && card.desc}
          </div>
        ))}
      </div>

      {/* ----- MODAL POPUP ----- */}
      {activeCard && (
        <div className="modal-overlay">
          <div className="modal-box">
            <span className="close-btn" onClick={() => setActiveCard(null)}>×</span>

            <img src={activeCard.img} className="modal-img" alt="" />
            <h2>{activeCard.title}</h2>

            <div className="modal-desc">
              {typeof activeCard.desc === "string" ? (
                <p>{activeCard.desc}</p>
              ) : (
                activeCard.desc
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default About;
