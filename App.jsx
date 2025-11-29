import './App.css';
import { Header } from "./assets/Header";
import { Home } from "./assets/Home";
import { CartModal } from "./assets/CartModal";
import { useState } from "react";

function App() {
  const [cart, setCart] = useState([]);
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Header cartCount={cart.length} setShowModal={setShowModal} />
      <Home cart={cart} setCart={setCart} />

      {showModal && (
        <CartModal cart={cart} setCart={setCart} setShowModal={setShowModal} />
      )}
    </>
  );
}

export default App;