interface Props {
  rating: number; // 1-5
}

export default function StarRating({ rating }: Props) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i} style={{ color: i <= rating ? "gold" : "lightgray" }}>
        ★
      </span>
    );
  }
  return <span>{stars}</span>;
}
