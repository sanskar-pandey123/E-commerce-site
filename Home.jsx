import React from "react";
import HeroSection from "../components/HeroSection";
import About from "../pages/About";
import Services from "../pages/Services";
import Contact from "../pages/Contact";
import Help from "../pages/Help";
import itemsData from "../data/products";
import ItemCard from "../components/ItemCard";
import "../components/Items.css";

const Home = () => {
  const featuredItems = itemsData.slice(0, 3); // top 3 products

  return (
    <>
      <HeroSection />

      {/* Featured Products Section */}
      <div className="items-page">
        <h2 className="items-title">Featured Products</h2>

        <div className="items-grid">
          {featuredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>

      <About />
      <Services />
      <Contact />
      <Help />
    </>
  );
};

export default Home;
