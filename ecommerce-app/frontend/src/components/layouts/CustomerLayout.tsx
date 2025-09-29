import { Link, useNavigate } from "react-router-dom";
import Navbar from "../cart/Navbar";
import "./CustomerLayout.css"; // Import CSS

export function CustomerLayout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="customer-dashboard">
      <nav className="customer-navbar">
        <div className="customer-nav-links">
          <Link to="/customer">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/customer/orders">My Orders</Link>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </nav>

      <Navbar /> 

      <main className="customer-main">
        {children}
      </main>
    </div>
  );
}
