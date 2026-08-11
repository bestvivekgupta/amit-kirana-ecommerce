import { Routes, Route } from "react-router-dom";


// Main Layout
import MainLayout from "./layouts/MainLayout";


// User Pages
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import CategoryPage from "./pages/CategoryPage";
import SearchPage from "./pages/SearchPage";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import CustomerDashboard from "./pages/CustomerDashboard";
import Register from "./pages/Register";
import MyOrders from "../src/custom/MyOrders";



// Admin Layout
import AdminLayout from "./admin/components/AdminLayout";


// Admin Pages
import Dashboard from "./admin/pages/Dashboard";
import Categories from "./admin/pages/Categories";
import Products from "./admin/pages/Products";
import AddProduct from "./admin/pages/AddProduct";
import AdminLogin from "./admin/pages/Login";
import Orders from "./admin/pages/Orders";
import OrderDetails from "./admin/pages/OrderDetails";
import Customers from "./admin/pages/Customers";



// Auth
import ProtectedRoute from "./components/ProtectedRoute";




function App() {

  return (

    <Routes>


      {/* ================= User Routes ================= */}


      <Route
        path="/"
        element={<MainLayout />}
      >


        <Route
          index
          element={<Home />}
        />


        <Route
          path="product/:id"
          element={<ProductDetails />}
        />


        <Route
          path="category/:slug"
          element={<CategoryPage />}
        />


        <Route
          path="search"
          element={<SearchPage />}
        />


        <Route
          path="cart"
          element={<Cart />}
        />


        <Route
          path="checkout"
          element={<Checkout />}
        />


        <Route
          path="order-success"
          element={<OrderSuccess />}
        />


        {/* Customer Login */}

        <Route
          path="login"
          element={<Login />}
        />

        <Route
          path="/customer/dashboard"
          element={<CustomerDashboard />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/customer/orders"
          element={<MyOrders />}
        />


      </Route>






      {/* ================= Admin Login ================= */}


      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />






      {/* ================= Admin Panel ================= */}


      <Route

        path="/admin"

        element={

          <ProtectedRoute>

            <AdminLayout />

          </ProtectedRoute>

        }

      >


        <Route
          index
          element={<Dashboard />}
        />


        <Route
          path="categories"
          element={<Categories />}
        />


        <Route
          path="products"
          element={<Products />}
        />


        <Route
          path="products/add"
          element={<AddProduct />}
        />


        <Route
          path="products/edit/:id"
          element={<AddProduct />}
        />


        <Route
          path="orders"
          element={<Orders />}
        />


        <Route
          path="orders/:id"
          element={<OrderDetails />}
        />

        <Route
  path="customers"
  element={<Customers />}
/>


      </Route>



    </Routes>

  );

}


export default App;