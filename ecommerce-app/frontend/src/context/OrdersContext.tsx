import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import { createOrder, getOrders, updateOrderStatus } from "../api/ordersApi";
import { io, type Socket } from "socket.io-client";

interface OrderItem {
  id: string;
  product: { name: string; price: number };
  quantity: number;
  priceAtPurchase: number;
}

export interface Order {
  id: string;
  totalPrice: number;
  status: string;
  items: OrderItem[];
  createdAt: string;
  user?: { email: string };
}

interface PlaceOrderPayload {
  items: { productId: string; quantity: number }[];
  amount: number;
  paymentMethod: "online" | "cod";
  paymentId?: string | null;
  address: string;
}

interface OrdersContextType {
  orders: Order[];
  fetchOrders: () => void;
  placeOrder: (payload: PlaceOrderPayload) => Promise<void>;
  changeStatus: (orderId: string, status: string) => void;
}

export const OrdersContext = createContext<OrdersContextType>({} as OrdersContextType);

export const OrdersProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState<Order[]>([]);
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    if (!user?.token) return;

    const s = io("http://localhost:4000", {
      auth: { token: user.token },
    });

    setSocket(s);

    s.on("orderCreated", (newOrder: Order) => {
      setOrders((prev) =>
        prev.some((o) => o.id === newOrder.id) ? prev : [...prev, newOrder]
      );
    });

    s.on("orderUpdated", (updatedOrder: Order) => {
      setOrders((prev) =>
        prev.map((order) => (order.id === updatedOrder.id ? updatedOrder : order))
      );
    });

    return () => {
      s.disconnect();
    };
  }, [user?.token]);

  const fetchOrders = async () => {
    if (!user?.token) return;
    try {
      const data = await getOrders(user.token);
      setOrders(data);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    }
  };

  const placeOrder = async (payload: PlaceOrderPayload) => {
    if (!user?.token || !socket) return;
    try {
      const newOrder = await createOrder(user.token, payload);

      socket.emit("orderCreated", newOrder);
      setOrders((prev) => [...prev, newOrder]);
    } catch (err) {
      console.error("Failed to place order:", err);
    }
  };

  const changeStatus = async (orderId: string, status: string) => {
    if (!user?.token || !socket) return;
    try {
      const updatedOrder = await updateOrderStatus(user.token, orderId, status);

      socket.emit("orderUpdated", updatedOrder);
      setOrders((prev) =>
        prev.map((order) => (order.id === updatedOrder.id ? updatedOrder : order))
      );
    } catch (err) {
      console.error("Failed to update order status:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [user?.token]);

  return (
    <OrdersContext.Provider value={{ orders, fetchOrders, placeOrder, changeStatus }}>
      {children}
    </OrdersContext.Provider>
  );
};
