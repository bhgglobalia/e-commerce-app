import axios from "axios";

const API_URL = "http://localhost:4000";

export const createPaymentIntent = async (token: string, amount: number) => {
  const res = await axios.post(
    `${API_URL}/payments`,
    { amount }, 
    { headers: { Authorization: `Bearer ${token}` } } 
  );
  return res.data; 
};


export const retrievePayment = async (paymentIntentId: string) => {
  const res = await axios.post(`${API_URL}/payments/retrieve`, { paymentIntentId });
  return res.data;
};
