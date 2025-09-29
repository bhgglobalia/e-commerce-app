import { useNavigate } from "react-router-dom";
import { FaShoppingCart, FaEye, FaEdit, FaTrash } from "react-icons/fa";
import "./ProductItem.css";

interface Props {
  product: any;
  onEdit?: (product: any) => void;
  onDelete?: (id: string) => void;
  isAdmin?: boolean;
  onAddToCart?: () => void;
}

export default function ProductItem({ product, onEdit, onDelete, isAdmin, onAddToCart }: Props) {
  const navigate = useNavigate();

  return (
    <div className="product-card">
      <div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <p className="price">${product.price}</p>
        <p className="stock">Stock: {product.stock}</p>
        <p className="category">{product.category}</p>
      </div>

      <div className="product-actions">
        {isAdmin ? (
          <>
            <button className="edit-btn" onClick={() => onEdit && onEdit(product)}>
              <FaEdit size={16} style={{ marginRight: 4 }} /> Edit
            </button>
            <button className="delete-btn" onClick={() => onDelete && onDelete(product.id)}>
              <FaTrash size={16} style={{ marginRight: 4 }} /> Delete
            </button>
          </>
        ) : (
          <>
            {onAddToCart && (
              <button className="cart-btn" onClick={onAddToCart}>
                <FaShoppingCart size={16} style={{ marginRight: 4 }} /> Add to Cart
              </button>
            )}
            <button className="view-btn" onClick={() => navigate(`/products/${product.id}`)}>
              <FaEye size={16} style={{ marginRight: 4 }} /> View
            </button>
          </>
        )}
      </div>
    </div>
  );
}
