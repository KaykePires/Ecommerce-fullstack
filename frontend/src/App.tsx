import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { CartProvider } from "./contexts/CartContext";
import { Home } from "./components/pages/Homepage/HomePage";
import { Login } from "./components/pages/LoginPage";
import { Register } from "./components/pages/RegisterPage";
import { AdminRoute } from "./components/ProtectedRoute";
import { AdminPage } from "./components/pages/Adminpage/AdminPage";
import { ProductDetailPage } from "./components/pages/CatalogPage/ProductDetailPage";
import { CartPage } from "./components/pages/CartPage/CartPage";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/admin"
              element={
                <AdminRoute requireAdmin>
                  <AdminPage />
                </AdminRoute>
              }
            />
            <Route path="/produto/:id" element={<ProductDetailPage />} />
            <Route path="/carrinho" element={<CartPage />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
