import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Items.css";

const ItemCard = ({ item }) => {
  const { addToCart, handleBuyNow } = useContext(CartContext);
  const navigate = useNavigate();

  const handleBuy = () => {
    handleBuyNow(item, false);  // Buy Now from product page
    navigate("/checkout");
  };

  return (
    <div className="item-box">

      <div className="item-img-wrap">
        <img src={item.image} alt={item.name} className="item-img" />
      </div>

      <h2 className="item-name">{item.name}</h2>
      <p className="item-desc">{item.description}</p>
      <h3 className="item-price">₹{item.price}</h3>

      <div className="item-buttons">

        {/* ADD TO CART */}
        <button 
          className="item-btn"
          onClick={() => addToCart(item)}
        >
          Add to Cart
        </button>

        {/* BUY NOW */}
        <button
          className="buy-btn"
          onClick={handleBuy}
        >
          Buy Now
        </button>

      </div>
    </div>
  );
};

export default ItemCard;
