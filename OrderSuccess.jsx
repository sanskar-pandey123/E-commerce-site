import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./OrderSuccess.css";

const OrderSuccess = () => {
  const { orderData } = useContext(CartContext);
  const navigate = useNavigate();

  if (!orderData) {
    return <h2>No order found!</h2>;
  }

  return (
    <div className="success-container">

      {/* Success Animation */}
      <div className="success-animation">
        <div className="tick">&#10004;</div>
      </div>

      <h1>Order Confirmed!</h1>
      <p className="success-text">
        Thank you for shopping with us. Your order has been successfully placed.
      </p>

      {/* ORDER DETAILS */}
      <div className="success-box">

        <p><strong>Order ID:</strong> #{orderData.orderId}</p>

        <h3>Product Details</h3>
        <div className="product-row">
          <img src={orderData.item.image} alt={orderData.item.name} />
          <div>
            <p className="product-name">{orderData.item.name}</p>
            <p className="product-price">₹{orderData.item.price}</p>
          </div>
        </div>

        <h3>Delivery Details</h3>
        <p><strong>Name:</strong> {orderData.address.name}</p>
        <p><strong>Phone:</strong> +91 {orderData.phone}</p>
        <p>
          <strong>Address:</strong>{" "}
          {orderData.address.address}, {orderData.address.city},{" "}
          {orderData.address.state} - {orderData.address.pincode},{" "}
          {orderData.address.country}
        </p>

        <h3>Total Paid</h3>
        <p className="total-paid">₹{orderData.total}</p>
      </div>

      {/* BUTTONS */}
      <div className="btn-row">
        <button
          className="btn-home"
          onClick={() => navigate("/products")}
        >
          Continue Shopping
        </button>

        <button
          className="btn-orders"
          onClick={() => navigate("/orders")}
        >
          View Orders
        </button>
      </div>
    </div>
  );
};

export default OrderSuccess;
