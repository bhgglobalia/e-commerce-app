import { useEffect, useState } from "react";
import { getReviews } from "../../api/api";

export default function ReviewsList({ productId, refresh }: { productId: string; refresh: number }) {
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    const fetchReviews = async () => {
      const data = await getReviews(productId);
      setReviews(data);
    };
    fetchReviews();
  }, [productId, refresh]);

  if (reviews.length === 0) return <p>No reviews yet.</p>;

  const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <div style={{ marginTop: "20px" }}>
      <h4>
        Reviews (Average: {avgRating.toFixed(1)}/5){" "}
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} style={{ color: star <= avgRating ? "gold" : "lightgray" }}>★</span>
        ))}
      </h4>
      {reviews.map((r, idx) => (
        <div key={idx} style={{ borderTop: "1px solid #ddd", padding: "10px 0" }}>
          <div>
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star} style={{ color: star <= r.rating ? "gold" : "lightgray" }}>★</span>
            ))}
          </div>
          <p>{r.comment}</p>
          <small>By {r.user?.name || "Anonymous"}</small>
        </div>
      ))}
    </div>
  );
}
