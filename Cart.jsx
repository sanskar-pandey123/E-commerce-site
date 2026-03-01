import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Cart.css";   // ⭐ IMPORTANT

const Cart = () => {
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    saveForLater,
    handleBuyNow,
  } = useContext(CartContext);

  const navigate = useNavigate();

  const total = cart.reduce(
    (acc, item) => acc + item.price * (item.qty || 1),
    0
  );

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <h2 className="empty-cart">Your cart is empty</h2>
      ) : (
        <div style={{ display: "flex", gap: "20px" }}>

          {/* LEFT SIDE */}
          <div style={{ width: "70%" }}>
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                
                <img src={item.image} alt="" className="cart-img" />

                <div className="cart-details">
                  <h3>{item.name}</h3>
                  <p className="cart-desc">₹{item.price}</p>

                  <p style={{ color: "green" }}>Delivery in 3–5 days</p>

                  <div style={{ display: "flex", gap: "10px" }}>
                    <button className="qty-btn" onClick={() => decreaseQty(item.id)}>-</button>
                    <span style={{ padding: "4px 10px", border: "1px solid #ccc" }}>
                      {item.qty}
                    </span>
                    <button className="qty-btn" onClick={() => increaseQty(item.id)}>+</button>
                  </div>

                  <div style={{ marginTop: "10px" }}>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                      Remove
                    </button>

                    <button className="save-btn" onClick={() => saveForLater(item.id)}>
                      Save for Later
                    </button>
                  </div>
                </div>

                <div className="cart-price">₹{item.price * item.qty}</div>

              </div>
            ))}
          </div>

          {/* RIGHT SIDE — PRICE BOX */}
          <div className="price-box">
            <h3>Price Details</h3>
            <hr />

            <p>
              Price ({cart.length} items)
              <span style={{ float: "right" }}>₹{total}</span>
            </p>

            <p>
              Delivery
              <span style={{ float: "right", color: "green" }}>FREE</span>
            </p>

            <hr />

            <h2>
              Total Amount
              <span style={{ float: "right" }}>₹{total}</span>
            </h2>

            <button
              className="place-order-btn"
              onClick={() => {
                handleBuyNow({
                  name: "Cart Order",
                  price: total,
                  image: cart[0]?.image,
                });
                navigate("/checkout");
              }}
            >
              Place Order
            </button>

          </div>

        </div>
      )}
    </div>
  );
};

export default Cart;
