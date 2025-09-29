import axios from "axios";

const API_URL = "http://localhost:4000/reviews";

const token = localStorage.getItem("token");

export const fetchReviews = async (productId: string) => {
    const res = await axios.get(`${API_URL}/${productId}`);
    return res.data;
};

export const submitReview = async (
    productId: string,
    comment: string,
    rating: number
) => {
    const res = await axios.post(
        `${API_URL}/${productId}`,
        { comment, rating },
        { headers: { Authorization: `Bearer ${token}` } }
    );
    return res.data;
};