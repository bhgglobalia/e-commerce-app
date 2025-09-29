import { useContext, useState } from "react";
import { PaymentFormWrapper } from "./PaymentForm";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import { createOrder } from "../api/ordersApi";

export default function CheckoutPage() {
  const { items: cartItems } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const token = user?.token;

  const [paymentMethod, setPaymentMethod] = useState<"online" | "cod">("online");
  const [address, setAddress] = useState("");
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [error, setError] = useState("");

  if (!token) return <p>Please login to checkout</p>;
  if (!cartItems || cartItems.length === 0) return <p>Your cart is empty</p>;

  const subtotal = cartItems.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);
  const totalTax = cartItems.reduce((sum, item) => sum + ((item.product?.price || 0) * item.quantity * 0.1), 0);
  const total = subtotal + totalTax;

  const handleOrderSuccess = async (paymentId: string | null) => {
  if (!address.trim()) return alert("Please enter your shipping address");

  try {
    await createOrder(token, {
      items: cartItems,
      amount: total,
      paymentMethod,
      paymentId: paymentId, 
      address
    });

    setOrderSuccess(true);
  } catch (err: any) {
    setError(err.message || "Order failed");
  }
};


  if (orderSuccess) return <h2>Order placed successfully!</h2>;

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <h2>Checkout</h2>

      {cartItems.map((item) => (
        <div key={item.productId}>
          {item.product?.name} - ${item.product?.price} x {item.quantity} = $
          {(item.product?.price * item.quantity).toFixed(2)}
        </div>
      ))}

      <hr />
      <p>Subtotal: ${subtotal.toFixed(2)}</p>
      <p>Total Tax: ${totalTax.toFixed(2)}</p>
      <h3>Total: ${total.toFixed(2)}</h3>

      <div style={{ margin: "20px 0" }}>
        <label>Shipping Address:</label>
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter your shipping address"
          style={{ width: "100%", height: "80px" }}
        />
      </div>

      <div style={{ marginBottom: "20px" }}>
        <label>Payment Method:</label>
        <div>
          <input type="radio" name="payment" value="online" checked={paymentMethod === "online"} onChange={() => setPaymentMethod("online")} /> Online Payment
        </div>
        <div>
          <input type="radio" name="payment" value="cod" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} /> Cash on Delivery
        </div>
      </div>

      {paymentMethod === "online" && (
        <PaymentFormWrapper token={token} amount={total} onSuccess={(paymentId) => handleOrderSuccess(paymentId)} />
      )}

      {paymentMethod === "cod" && (
        <button onClick={() => handleOrderSuccess(null)} style={{ padding: "10px 20px", marginTop: "10px" }}>
          Place Order (Cash on Delivery)
        </button>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
