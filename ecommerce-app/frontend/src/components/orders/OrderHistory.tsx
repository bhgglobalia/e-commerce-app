import { useContext } from "react";
import { OrdersContext } from "../../context/OrdersContext";

export default function OrderHistory() {
  const { orders } = useContext(OrdersContext);

  if (orders.length === 0) return <p>No past orders found</p>;

  return (
    <div>
      <h2>Your Orders</h2>
      {orders.map((order) => (
        <div key={order.id} style={{ border: "1px solid #ccc", margin: "10px 0", padding: "10px" }}>
          <p><strong>Order ID:</strong> {order.id}</p>
          <p><strong>Status:</strong> {order.status}</p>
          <p><strong>Total:</strong> ${order.totalPrice}</p>
          <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
          <ul>
            {order.items.map((item) => (
              <li key={item.id}>
                {item.product.name} x {item.quantity} = ${item.priceAtPurchase * item.quantity}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
