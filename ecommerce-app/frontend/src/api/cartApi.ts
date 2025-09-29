import axios from "axios";

const API_URL = "http://localhost:4000"; 

export const getCart = async (token: string) => {
  const res = await axios.get(`${API_URL}/carts`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const addToCart = async (token: string, productId: string, quantity: number) => {
  const res = await axios.post(
    `${API_URL}/carts/add`,
    { productId, quantity },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

export const removeFromCart = async (token: string, productId: string) => {
  const res = await axios.post(
    `${API_URL}/carts/remove`,
    { productId },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

export const updateCartQuantity = async (token: string, productId: string, quantity: number) => {
  const res = await axios.put(
    `${API_URL}/carts/update`,
    { productId, quantity },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};
