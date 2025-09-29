import { useEffect, useState } from "react";
import { getAllReviews, replyToReview } from "../api/api";

export default function AdminReviews() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [replyText, setReplyText] = useState<{ [key: string]: string }>({});

  const fetchReviews = async () => {
    try {
      const data = await getAllReviews();
      setReviews(data);
    } catch (err) {
      console.error("Error fetching reviews:", err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleReply = async (reviewId: string) => {
    if (!replyText[reviewId]?.trim()) return alert("Enter reply text");
    await replyToReview(reviewId, replyText[reviewId]);
    setReplyText({ ...replyText, [reviewId]: "" });
    fetchReviews();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin: All Product Reviews</h2>
      {reviews.length === 0 && <p>No reviews yet.</p>}
      {reviews.map((r) => (
        <div key={r.id} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
          <p><strong>Product:</strong> {r.product?.name}</p>
          <p><strong>User:</strong> {r.user?.email || "Anonymous"}</p>
          <p><strong>Rating:</strong>{" "}
            {[1,2,3,4,5].map(s => <span key={s} style={{color: s <= r.rating ? 'gold' : 'lightgray'}}>★</span>)}
          </p>
          <p><strong>Comment:</strong> {r.comment}</p>
          {r.reply ? (
            <p><strong>Admin Reply:</strong> {r.reply}</p>
          ) : (
            <div>
              <textarea
                value={replyText[r.id] || ""}
                onChange={e => setReplyText({...replyText, [r.id]: e.target.value})}
                placeholder="Write reply..."
                style={{ width: "100%", marginBottom: "5px" }}
              />
              <button onClick={() => handleReply(r.id)}>Reply</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
