import { useContext } from "react";
import { OrdersContext } from "../../context/OrdersContext";

export default function AdminOrders() {
    const { orders, changeStatus } = useContext(OrdersContext);

    if (orders.length === 0) {
        return <p>No orders available</p>
    }

    return (
        <div>
            <h2>All orders</h2>
            {orders.map((order) => (
                <div
                    key={order.id}
                    style={{ border: "1px solid #ccc", margin: "10px 0", padding: "10px" }}>
                    <p><strong>Order ID:</strong> {order.id}</p>
                    <p><strong>User:</strong>{order.user?.email}</p>
                    <p><strong>Status:</strong>{order.status}</p>
                    <p><strong>Total:</strong>${order.totalPrice}</p>
                    <select
                        value={order.status}
                        onChange={(e) => changeStatus(order.id, e.target.value)}
                    >
                        <option value="pending">Pending</option>
                        <option value="shipped">Shipped</option>
                        <option value="completed">Completed</option>
                    </select>

                    <ul>
                        {order.items.map((item) => (
                            <li key={item.id}>
                                {item.product.name}x{item.quantity} = ${item.priceAtPurchase * item.quantity}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    )
}