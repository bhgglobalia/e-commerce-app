import { createContext, useState, useContext, useEffect, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import { getCart, addToCart, removeFromCart, updateCartQuantity } from "../api/cartApi";

export interface ProductType {
  id: string;
  name: string;
  price: number;
  tax?: number;
  stock?: number;
  description?: string;
}

export interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  product: ProductType;
}

interface CartContextType {
  items: CartItem[];
  fetchCart: () => void;
  addItem: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  updateItem: (productId: string, quantity: number) => void;
}

export const CartContext = createContext<CartContextType>({} as CartContextType);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useContext(AuthContext);
  const [items, setItems] = useState<CartItem[]>([]);

  const fetchCart = async () => {
    if (!user?.token) return;
    try {
      const data = await getCart(user.token);
      setItems(data.items);
    } catch (err) {
      console.error("Failed to fetch cart:", err);
    }
  };

  const addItem = async (productId: string, quantity: number) => {
    if (!user?.token) return;
    try {
      const data = await addToCart(user.token, productId, quantity);
      setItems(data.items);
    } catch (err) {
      console.error("Failed to add item:", err);
    }
  };

  const removeItem = async (productId: string) => {
    if (!user?.token) return;
    try {
      const data = await removeFromCart(user.token, productId);
      setItems(data.items);
    } catch (err) {
      console.error("Failed to remove item:", err);
    }
  };

  const updateItem = async (productId: string, quantity: number) => {
    if (!user?.token) return;
    try {
      const data = await updateCartQuantity(user.token, productId, quantity);
      setItems(data.items);
    } catch (err) {
      console.error("Failed to update item quantity:", err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [user?.token]);

  return (
    <CartContext.Provider value={{ items, fetchCart, addItem, removeItem, updateItem }}>
      {children}
    </CartContext.Provider>
  );
};
