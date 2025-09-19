import React from "react";
import { Link } from "react-router-dom";
import "../css/AdminSidebar.css";
import { useAuth } from "../Context/AuthContext";

export default function AdminSidebar() {
  const { logout } = useAuth();

  return (
    <div className="custom-admin-sidebar">
      <h3 className="custom-sidebar-title">⚙️ Admin Panel</h3>
      <ul className="custom-sidebar-menu">
        <li className="custom-sidebar-item">
          <Link className="custom-sidebar-link" to="AdminInteriorDesigns">
            🎨 Interior Designs
          </Link>
        </li>
        <li className="custom-sidebar-item">
          <Link className="custom-sidebar-link" to="carts">
            🛒 User Carts
          </Link>
        </li>
        <li className="custom-sidebar-item">
          <Link className="custom-sidebar-link" to="contacts">
            📩 User Contacts
          </Link>
        </li><li className="custom-sidebar-item">
          <Link className="custom-sidebar-link" to="orders">
            📦 Orders
          </Link>
        </li>
        <li className="custom-sidebar-item">
          <Link className="custom-sidebar-link" to="/home">
            ⬅ Back to Home
          </Link>
        </li>
        <li className="custom-sidebar-item">
          <button
            className="custom-sidebar-link logout-btn"
            onClick={logout}
          >
            🚪 Logout
          </button>
        </li>
      </ul>
    </div>
  );
}
