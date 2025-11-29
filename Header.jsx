import React from "react";
import "./Header.css";

export const Header = ({ cartCount, setShowModal }) => {
  return (
    <nav className="navbar">
      <h2 className="logo">Home</h2>
      <ul>
        <li>
          <button className="cart-btn" onClick={() => setShowModal(true)}>
            Cart ({cartCount})
          </button>
        </li>
      </ul>
    </nav>
  );
};