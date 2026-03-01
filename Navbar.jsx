import React, { useState, useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./Navbar.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

const Navbar = () => {
  const { cart } = useContext(CartContext);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="main-navbar">
      
      {/* LOGO */}
      <Link to="/" className="nav-logo">E-Shop</Link>

      {/* HAMBURGER ICON */}
      <i 
        className="fas fa-bars hamburger-icon" 
        onClick={() => setMenuOpen(!menuOpen)}
      ></i>

      {/* MENU */}
      <div className={menuOpen ? "nav-menu active" : "nav-menu"}>
        <NavLink to="/" className="nav-link" onClick={() => setMenuOpen(false)}>Home</NavLink>
        <NavLink to="/products" className="nav-link" onClick={() => setMenuOpen(false)}>Products</NavLink>
        <NavLink to="/about" className="nav-link" onClick={() => setMenuOpen(false)}>About</NavLink>
        <NavLink to="/services" className="nav-link" onClick={() => setMenuOpen(false)}>Services</NavLink>
        <NavLink to="/contact" className="nav-link" onClick={() => setMenuOpen(false)}>Contact</NavLink>
        <NavLink to="/help" className="nav-link" onClick={() => setMenuOpen(false)}>Help</NavLink>

        <Link to="/cart" className="nav-cart" onClick={() => setMenuOpen(false)}>
          Cart <span className="cart-count">{cart.length}</span>
        </Link>
      </div>

    </nav>
  );
};

export default Navbar;
