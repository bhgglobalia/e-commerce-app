import axios from "axios";
const API_URL = "http://localhost:4000"; 

export const createOrder = async (token: string, orderData: any) => {
  const res = await axios.post(`${API_URL}/orders`, orderData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};


export const getOrders = async (token: string) => {
  const res = await axios.get(`${API_URL}/orders`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const getOrderById = async (token: string, orderId: string) => {
  const res = await axios.get(`${API_URL}/orders/${orderId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const updateOrderStatus = async (
  token: string,
  orderId: string,
  status: string
) => {
  const res = await axios.patch(
    `${API_URL}/orders/${orderId}/status`,
    { status },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};
