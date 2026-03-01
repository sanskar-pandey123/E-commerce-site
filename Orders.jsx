import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import "./Orders.css";

const Orders = () => {
  const { orders } = useContext(CartContext);
  const [activeOrder, setActiveOrder] = useState(null);

  return (
  <div className="orders-container">

      <h2>My Orders</h2>

      {!orders || orders.length === 0 ? (
        <p>No orders yet. Place your first order!</p>
      ) : (
        <div className="orders-list">
          {orders.map((o) => (
            <div className="order-card" key={o.orderId}>
              <div className="left">
                <img src={o.item.image} alt={o.item.name} />
              </div>

              <div className="middle">
                <p className="product-name">{o.item.name}</p>
                <p className="order-id">Order #{o.orderId}</p>
                <p className="order-date">Placed: {o.placedAt}</p>
                <p className={`status status-${o.status.toLowerCase()}`}>
                  Status: {o.status}
                </p>
              </div>

              <div className="right">
                <p className="price">₹{o.total}</p>
                <button onClick={() => setActiveOrder(o)}>
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===== MODAL ===== */}
      {activeOrder && (
        <div className="order-modal-overlay">
          <div className="order-modal">
            <span className="close-btn" onClick={() => setActiveOrder(null)}>
              ✕
            </span>

            <h3>Order Details</h3>

            {/* PRODUCT INFO */}
            <div className="modal-product">
              <img src={activeOrder.item.image} alt="" />
              <div>
                <h4>{activeOrder.item.name}</h4>
                <p>Price: ₹{activeOrder.item.price}</p>
                <p>Order ID: #{activeOrder.orderId}</p>
              </div>
            </div>

            {/* DELIVERY DETAILS */}
            <div className="delivery-details">
              <h4>Delivery Details</h4>
              <p><strong>Name:</strong> {activeOrder.address.name}</p>
              <p><strong>Phone:</strong> {activeOrder.phone}</p>
              <p>
                <strong>Address:</strong>{" "}
                {activeOrder.address.address},{" "}
                {activeOrder.address.city},{" "}
                {activeOrder.address.state} -{" "}
                {activeOrder.address.pincode}
              </p>
            </div>

            {/* HIGHLIGHT */}
            <div className="highlight-box">
              🚚 Expected Delivery by{" "}
              <strong>
                {new Date(
                  Date.now() + 4 * 24 * 60 * 60 * 1000
                ).toDateString()}
              </strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
