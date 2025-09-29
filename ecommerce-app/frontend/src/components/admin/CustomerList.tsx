import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { getAllCustomers } from "../../api/api";
import "./CustomerList.css";

interface Customer {
  id: string;
  email: string;
  role: string;
}

export default function CustomerList() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const { user } = useContext(AuthContext);

  const fetchCustomers = async () => {
    if (!user?.token) return;
    const data = await getAllCustomers(user.token);
    setCustomers(data);
  };

  useEffect(() => {
    fetchCustomers();
  }, [user?.token]);

  return (
    <div className="customer-list-container">
      <h2>All Customers</h2>

      {customers.length === 0 ? (
        <p>No customers found</p>
      ) : (
        <table className="customer-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.email}</td>
                <td>{c.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
