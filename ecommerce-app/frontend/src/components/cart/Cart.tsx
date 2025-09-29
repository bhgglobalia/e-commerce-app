import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import './Cart.css';

export default function Cart() {
  const { items, removeItem, updateItem } = useContext(CartContext);
  const navigate = useNavigate();

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const tax = items.reduce((sum, item) => sum + item.product.price * item.quantity * 0.1, 0);
  const total = subtotal + tax;

  const handleIncrease = (itemId: string, currentQty: number) => {
    updateItem(itemId, currentQty + 1);
  };

  const handleDecrease = (itemId: string, currentQty: number) => {
    if (currentQty > 1) updateItem(itemId, currentQty - 1);
  };

  return (
    <div>
      <h2>Your Cart</h2>

      {items.length === 0 && <p>Cart is empty</p>}

      <ul>
        {items.map((item) => (
          <li key={item.productId} style={{ marginBottom: 15, borderBottom: "1px solid #ccc", paddingBottom: 10 }}>
            <strong>{item.product.name}</strong> - ${item.product.price} x {item.quantity} = $
            {(item.product.price * item.quantity).toFixed(2)}

            <div style={{ marginTop: 5 }}>
              <button onClick={() => handleDecrease(item.productId, item.quantity)} style={{ marginRight: 5 }}>
                -
              </button>
              <span>{item.quantity}</span>
              <button onClick={() => handleIncrease(item.productId, item.quantity)} style={{ marginLeft: 5 }}>
                +
              </button>
            </div>

            <div style={{ marginTop: 5 }}>
              <button onClick={() => removeItem(item.productId)} style={{ marginRight: 10, color: "red" }}>
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      {items.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <p>Subtotal: ${subtotal.toFixed(2)}</p>
          <p>Total Tax: ${tax.toFixed(2)}</p>
          <h3>Total: ${total.toFixed(2)}</h3>

          <button
            onClick={() => navigate("/checkout")}
            style={{ padding: "10px 20px", cursor: "pointer", marginTop: 10 }}
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
}