import { useEffect, useState, useContext } from "react";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../../api/api";
import { AuthContext } from "../../context/AuthContext";
import { CartContext } from "../../context/CartContext";
import ProductItem from "./ProductItem";
import ProductForm from "./ProductForm";
import "./ProductList.css";

export default function ProductList() {
  const [products, setProducts] = useState<any[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { user } = useContext(AuthContext);
  const { addItem } = useContext(CartContext);

  const isAdmin = user?.role === "admin";
  const isCustomer = user?.role === "customer";

  const fetchProducts = async () => {
    const data = await getProducts();
    setProducts(data);
    setFilteredProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAdd = (data: any) => {
    createProduct(data).then(() => {
      fetchProducts();
      setEditingProduct(null);
      setShowForm(false);
    });
  };

  const handleUpdate = (data: any) => {
    if (!editingProduct) return;
    updateProduct(editingProduct.id, data).then(() => {
      fetchProducts();
      setEditingProduct(null);
      setShowForm(false);
    });
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Delete this product?")) {
      deleteProduct(id).then(() => fetchProducts());
    }
  };

  const handleAddToCart = (productId: string) => {
    addItem(productId, 1);
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    if (!term) {
      setFilteredProducts(products);
      return;
    }

    const lowerTerm = term.toLowerCase();
    const filtered = products.filter((p) => {
      const nameMatch = p.name.toLowerCase().includes(lowerTerm);
      const categoryMatch = p.category?.toLowerCase().includes(lowerTerm);
      const priceMatch =
        !isNaN(Number(term)) &&
        Number(term) >= 0 &&
        Number(term) === Math.floor(p.price);
      return nameMatch || categoryMatch || priceMatch;
    });
    setFilteredProducts(filtered);
  };

  return (
    <div className="product-container">
      <div className="product-header">
        <h2>Products ({user?.role})</h2>
        {isAdmin && (
          <button
            className="admin-button"
            onClick={() => {
              setShowForm(!showForm);
              setEditingProduct(null);
            }}
          >
            {showForm ? "Hide Form" : "Add Product"}
          </button>
        )}
      </div>

      <input
        type="text"
        placeholder="Search by name, category or price..."
        value={searchTerm}
        onChange={(e) => handleSearch(e.target.value)}
        className="product-search"
      />

      {isAdmin && showForm && (
        <>
          <h3>{editingProduct ? "Edit Product" : "Add Product"}</h3>
          <ProductForm
            onSubmit={editingProduct ? handleUpdate : handleAdd}
            initialData={editingProduct || undefined}
            onCancel={() => setShowForm(false)}
          />
        </>
      )}

      <div className="product-grid">
        {filteredProducts.map((p) => (
          <ProductItem
            key={p.id}
            product={p}
            isAdmin={isAdmin}
            onEdit={(p) => { setEditingProduct(p); setShowForm(true); }}
            onDelete={handleDelete}
            onAddToCart={isCustomer ? () => handleAddToCart(p.id) : undefined}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && <p className="no-products">No products found.</p>}
    </div>
  );
}
