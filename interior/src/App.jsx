import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Components
import Header from "./compontents/Header";
import Footer from "./compontents/Footer";
import ProtectedRoute from "./compontents/ProtectedRoute";

// Pages
import Contacts from "./Pages/Contacts";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Projects from "./Pages/Projects";
import ServicesPage from "./Pages/ServicesPage";
import Hall from "./Pages/Hall";
import ModernOffice from "./Pages/ModernOffice";
import Kitchen from "./Pages/Kitchen";
import Bedroom from "./Pages/Bedroom";
import OpenSpace from "./Pages/OpenSpace";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import CartPage from "./Pages/CartPage";
import PaymentPage from "./Pages/PaymentPage";

// Context
import { CartProvider } from "./Context/CartContext";
import { AuthProvider } from "./Context/AuthContext";

// Admin
import AdminLayout from "./admin/AdminLayout";
import AdminInteriorDesigns from "./admin/AdminInteriorDesigns";
import AdminCarts from "./admin/AdminCarts";
import AdminContacts from "./admin/AdminContacts";
import AdminOrders from "./admin/AdminOrdersPage";

function UserLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Routes>
            {/* Public: Register & Login */}
            <Route path="/" element={<Register />} />
            <Route path="/login" element={<Login />} />

            {/* User Pages */}
            <Route path="/*" element={<UserLayout />}>
              <Route path="home" element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="services" element={<ServicesPage />} />
              <Route path="projects" element={<Projects />} />
              <Route path="contact" element={<Contacts />} />
              <Route path="cart" element={<CartPage />} />
              <Route path="payment" element={<PaymentPage />} />

              {/* Ideas */}
              <Route path="ideas/hall" element={<Hall />} />
              <Route path="ideas/office/modern" element={<ModernOffice />} />
              <Route path="ideas/kitchen" element={<Kitchen />} />
              <Route path="ideas/bedroom" element={<Bedroom />} />
              <Route path="ideas/office/open-space" element={<OpenSpace />} />
            </Route>

            {/* Admin Pages (Protected) */}
            <Route element={<ProtectedRoute role="admin" />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route
                  index
                  element={<Navigate to="AdminInteriorDesigns" replace />}
                />
                <Route
                  path="AdminInteriorDesigns"
                  element={<AdminInteriorDesigns />}
                />
                <Route path="carts" element={<AdminCarts />} />
                <Route path="contacts" element={<AdminContacts />} />
                <Route path="orders" element={<AdminOrders />} />
              </Route>
            </Route>

            {/* 404 fallback */}
            <Route path="*" element={<h2>404 - Page Not Found</h2>} />
          </Routes>

          {/* ✅ Toast container here */}
          <ToastContainer position="top-right" autoClose={2000} />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}
