import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { Home } from "./components/pages/Homepage/HomePage";
import { Login } from "./components/pages/LoginPage";
import { Register } from "./components/pages/RegisterPage";
import { AdminRoute } from "./components/ProtectedRoute";
import { AdminPage } from "./components/pages/Adminpage/AdminPage";
import { ProductDetailPage } from "./components/pages/CatalogPage/ProductDetailPage";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin" element={<AdminRoute requireAdmin>
            <AdminPage/>
          </AdminRoute>} />
          <Route path="/produto/:id" element={<ProductDetailPage  />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
