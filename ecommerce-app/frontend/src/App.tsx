import { Routes, Route, Navigate } from 'react-router-dom';
import Register from './components/auth/Register';
import Login from './components/auth/Login';
import ProductList from './components/products/ProductList';
import Cart from './components/cart/Cart';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { AdminLayout } from './components/layouts/AdminLayout';
import { CustomerLayout } from './components/layouts/CustomerLayout';
import OrderHistory from './components/orders/OrderHistory';
import AdminOrders from './components/orders/AdminOrders';
import CustomerList from './components/admin/CustomerList';
import ProductPage from './pages/productPage';
import AdminReviewsPage from './pages/AdminReviewsPage';
import CheckoutPage from './pages/CheckoutPage';

function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

      {/* Admin */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminLayout>
              <ProductList />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/orders"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminLayout>
              <AdminOrders />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/customers"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminLayout>
              <CustomerList />
            </AdminLayout>
          </ProtectedRoute>
        }
      />

      {/* Customer */}
      <Route
        path="/customer"
        element={
          <ProtectedRoute allowedRoles={['customer']}>
            <CustomerLayout>
              <ProductList />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/cart"
        element={
          <ProtectedRoute allowedRoles={['customer']}>
            <CustomerLayout>
              <Cart />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/orders"
        element={
          <ProtectedRoute allowedRoles={['customer']}>
            <CustomerLayout>
              <OrderHistory />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />

      {/* ✅ Product details with reviews */}


      <Route
        path="/products/:id"
        element={
          <ProtectedRoute allowedRoles={["customer", "admin"]}>
            <CustomerLayout>
              <ProductPage />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/reviews"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <AdminReviewsPage />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/checkout"
        element={
          <ProtectedRoute allowedRoles={["customer"]}>
            <CustomerLayout>
              <CheckoutPage />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />


      {/* Default → Login */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App;
