import axios from 'axios';

const API_URL = 'http://localhost:4000';

const axiosInstance = axios.create({ baseURL: API_URL });

export const setAuthToken = (token: string | null) => {
  if (token) axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  else delete axiosInstance.defaults.headers.common['Authorization'];
};

export const register = (email: string, password: string, role: 'admin' | 'customer') =>
  axiosInstance.post('/auth/register', { email, password, role }).then(res => res.data);

export const login = (email: string, password: string) =>
  axiosInstance.post('/auth/login', { email, password }).then(res => res.data);

export const getAllCustomers = async (token: string) => {
  const res = await axios.get(`${API_URL}/users/customers`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const searchProducts = async (filters: {
  keyword?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  onlyAvailable?: boolean;
}) => {
  const params: any = {};
  if (filters.keyword) params.keyword = filters.keyword;
  if (filters.category) params.category = filters.category;
  if (filters.minPrice !== undefined) params.minPrice = filters.minPrice;
  if (filters.maxPrice !== undefined) params.maxPrice = filters.maxPrice;
  if (filters.onlyAvailable !== undefined) params.available = filters.onlyAvailable;

  const res = await axios.get(`${API_URL}/products/search`, { params });
  return res.data;
};

export const getProducts = () => {
  const token = localStorage.getItem("token");
  return axiosInstance.get('/products', {
    headers: { Authorization: `Bearer ${token}` }
  }).then(res => res.data);
};

export const createProduct = (product: any) => axiosInstance.post('/products', product).then(res => res.data);
export const updateProduct = (id: string, product: any) => axiosInstance.patch(`/products/${id}`, product).then(res => res.data);
export const deleteProduct = (id: string) => axiosInstance.delete(`/products/${id}`).then(res => res.data);

export const getProductById = async (id: string) => {
  const token = localStorage.getItem("token");
  const res = await axios.get(`${API_URL}/products/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const getReviews = async (productId: string) => {
  const token = localStorage.getItem("token");
  const res = await axios.get(`${API_URL}/reviews/${productId}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data; 
};

export const addReview = async (productId: string, review: { rating: number; comment: string }) => {
  const token = localStorage.getItem("token");
  const res = await axios.post(`${API_URL}/reviews/${productId}`, review, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const getAllReviews = async () => {
  const token = localStorage.getItem("token");
  const res = await axios.get(`${API_URL}/reviews/admin/all`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const replyToReview = async (reviewId: string, reply: string) => {
  const token = localStorage.getItem("token");
  const res = await axios.post(`${API_URL}/reviews/${reviewId}/reply`, { reply }, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

