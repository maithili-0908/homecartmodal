import React from "react";
import "./CartModal.css";

export const CartModal = ({ cart, setCart, setShowModal }) => {

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <div className="modal-overlay" onClick={() => setShowModal(false)}>
  <div className="modal-content" onClick={(e) => e.stopPropagation()}>
    <h2>Cart Items</h2>

    {cart.length === 0 ? (
      <p>No items in cart</p>
    ) : (
      cart.map((item) => (
        <div className="modal-product" key={item.id}>
          <img src={item.pic} alt={item.name} />

          <div className="modal-details">
            <h3>{item.name}</h3>
            <p>{item.amt}</p>
          </div>

          <button className="btnRemove" onClick={() => removeItem(item.id)}>
            Remove
          </button>
        </div>
      ))
    )}

    <button className="close-btn" onClick={() => setShowModal(false)}>
      Close
    </button>
  </div>
</div>

  );
};