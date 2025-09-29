import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { ShoppingCart } from "lucide-react"; // nice cart icon

export default function CartButton({ onClick }: { onClick: () => void }) {
  const { items } = useContext(CartContext);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <button
      onClick={onClick}
      style={{
        position: "relative",
        background: "transparent",
        border: "none",
        cursor: "pointer",
      }}
    >
      <ShoppingCart size={28} />
      {totalItems > 0 && (
        <span
          style={{
            position: "absolute",
            top: -5,
            right: -5,
            background: "red",
            color: "white",
            borderRadius: "50%",
            padding: "2px 6px",
            fontSize: "12px",
            fontWeight: "bold",
          }}
        >
          {totalItems}
        </span>
      )}
    </button>
  );
}
