import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

export default function ProtectedRoute({ role }) {
  const { user } = useAuth();

  // Not logged in → go to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Logged in but wrong role → go to login
  if (role && user.role !== role) {
    return <Navigate to="/login" replace />;
  }

  // Otherwise → allow route
  return <Outlet />;
}
