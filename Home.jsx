import React, { useEffect, useState } from "react";
import { Product } from "./Product";
import "./Home.css";

export const Home = ({ cart, setCart }) => {
  const [products, setProducts] = useState([]);

  
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
       
        const updated = data.map((item) => ({
          id: item.id,
          name: item.title,
          amt: `Rs: ${Math.floor(item.price * 83)}`, // Convert USD → INR approx
          pic: item.image,
        }));
        setProducts(updated);
      });
  }, []);

  return (
    <div className="Product-container">
      {products.map((item) => (
        <Product key={item.id} product={item} cart={cart} setCart={setCart} />
      ))}
    </div>
  );
};