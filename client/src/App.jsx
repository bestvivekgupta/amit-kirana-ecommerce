import { Routes, Route } from "react-router-dom";

// Main Layout
import MainLayout from "./layouts/MainLayout";

// User Pages
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import CategoryPage from "./pages/CategoryPage";
import SearchPage from "./pages/SearchPage";
import Cart from "./pages/Cart";

// Admin Layout
import AdminLayout from "./admin/components/AdminLayout";

// Admin Pages
import Dashboard from "./admin/pages/Dashboard";
import Categories from "./admin/pages/Categories";
import Products from "./admin/pages/Products";
import AddProduct from "./admin/pages/AddProduct";

function App() {
  return (
    <Routes>

      {/* ================= User Routes ================= */}

      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="product/:id" element={<ProductDetails />} />
        <Route path="category/:slug" element={<CategoryPage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="cart" element={<Cart />} />
      </Route>

      {/* ================= Admin Routes ================= */}

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="categories" element={<Categories />} />
        <Route path="products" element={<Products />} />
        <Route path="products/add" element={<AddProduct />} />
      </Route>

    </Routes>
  );
}

export default App;