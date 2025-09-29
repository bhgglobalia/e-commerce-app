import { useState } from "react";
import { addReview } from "../../api/api";

export default function ReviewForm({ productId, onReviewAdded }: { productId: string; onReviewAdded: () => void }) {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!rating || !comment.trim()) return alert("Please add rating and comment");

        try {
            await addReview(productId, { rating, comment });
            setRating(0);
            setComment("");
            onReviewAdded();
        } catch (err) {
            console.error("Error adding review", err);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginTop: "15px" }}>
            <h4>Write a Review</h4>
            <div>
                {[1, 2, 3, 4, 5].map((star) => (
                    <span
                        key={star}
                        style={{
                            cursor: "pointer",
                            fontSize: "20px",
                            color: star <= rating ? "gold" : "lightgray",
                        }}
                        onClick={() => setRating(star)}
                    >
                        ★
                    </span>
                ))}
            </div>
            <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your review..."
                style={{ width: "100%", height: "80px", marginTop: "10px" }}
            />
            <br />
            <button type="submit">Submit Review</button>
        </form>
    );
}
