import React from "react";
import "./Product.css";

export const Product = ({ product, cart, setCart }) => {
  const addCart = () => {
    if (cart.some((item) => item.id === product.id)) {
      alert("Item already in cart");
      return;
    }
    setCart([...cart, product]);
  };

  return (
    <div className="Product card">
      <div className="img">
        <img src={product.pic} alt={product.name} />
      </div>

      <div className="details">
        <h3>{product.name.slice(0, 30)}...</h3>
        <p className="price">{product.amt}</p>

        <button onClick={addCart}>Add to Cart</button>
      </div>
    </div>
  );
};