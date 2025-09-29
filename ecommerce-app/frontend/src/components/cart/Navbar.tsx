import { useState } from "react";
import CartButton from "./CartButton";
import Cart from "./Cart";

export default function Navbar() {
  const [showCart, setShowCart] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "10px 20px",
        background: "#f8f8f8",
      }}
    >
      <h2>My Shop</h2>

      <CartButton onClick={() => setShowCart(!showCart)} />

      {showCart && (
        <div
          style={{
            position: "absolute",
            right: 20,
            top: 60,
            background: "white",
            border: "1px solid #ccc",
            borderRadius: 8,
            padding: 15,
            width: 350,
            zIndex: 1000,
          }}
        >
          <Cart />
        </div>
      )}
    </div>
  );
}
