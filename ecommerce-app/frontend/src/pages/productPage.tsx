// src/pages/ProductPage.tsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { addReview, getProductById, getReviews } from "../api/api";

interface Review {
  id: string;
  rating: number;
  comment: string;
  user: { email: string };
  reply?: string;
}

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<any>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [avgRating, setAvgRating] = useState<number>(0);
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState<string>("");

  const fetchData = async () => {
    if (!id) return;
    try {
      const prod = await getProductById(id);
      setProduct(prod);

      const revData = await getReviews(id);
      setReviews(revData.reviews || []);
      setAvgRating(revData.averageRating || 0);
    } catch (err) {
      console.error("Error fetching product/reviews:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    if (!rating || !comment.trim()) return alert("Please add rating and comment");

    try {
      await addReview(id, { rating, comment });
      setRating(0);
      setComment("");
      await fetchData(); // Refresh reviews and average rating
    } catch (err) {
      console.error("Error adding review:", err);
    }
  };

  if (!product) return <p>Loading product...</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>Price: ₹{product.price}</p>
      <p>Stock: {product.stock}</p>
      <p>Category: {product.category}</p>

      <hr />

      <h3>
        Average Rating: {avgRating.toFixed(1)} / 5{" "}
        {[1, 2, 3, 4, 5].map((s) => (
          <span key={s} style={{ color: s <= avgRating ? "gold" : "lightgray" }}>★</span>
        ))}
      </h3>

      <h3>Customer Reviews</h3>
      {reviews.length === 0 && <p>No reviews yet.</p>}
      {reviews.map((r) => (
        <div key={r.id} style={{ borderTop: "1px solid #ddd", padding: "10px 0" }}>
          <div>
            {[1, 2, 3, 4, 5].map((s) => (
              <span key={s} style={{ color: s <= r.rating ? "gold" : "lightgray" }}>★</span>
            ))}
          </div>
          <p>{r.comment}</p>
          <small>By {r.user?.email || "Anonymous"}</small>

          {r.reply && (
            <div style={{ marginTop: "5px", padding: "5px", background: "#f2f2f2", borderLeft: "3px solid blue" }}>
              <strong>Admin Reply:</strong> {r.reply}
            </div>
          )}
        </div>
      ))}

      <h3>Write a Review</h3>
      <form onSubmit={handleSubmit}>
        <div>
          {[1, 2, 3, 4, 5].map((s) => (
            <span
              key={s}
              style={{
                cursor: "pointer",
                fontSize: "24px",
                color: s <= rating ? "gold" : "lightgray",
                marginRight: "5px"
              }}
              onClick={() => setRating(s)}
            >
              ★
            </span>
          ))}
        </div>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Write your review..."
          style={{ width: "100%", marginTop: "10px", height: "80px", padding: "5px" }}
          required
        />
        <br />
        <button type="submit" style={{ marginTop: "10px", padding: "8px 16px" }}>Submit Review</button>
      </form>
    </div>
  );
}
