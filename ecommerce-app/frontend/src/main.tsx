import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { OrdersProvider } from './context/OrdersContext';

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(
  <React.StrictMode>
    <AuthProvider>
      <CartProvider>
        <OrdersProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
        </OrdersProvider>
      </CartProvider>
    </AuthProvider>
  </React.StrictMode>
);
