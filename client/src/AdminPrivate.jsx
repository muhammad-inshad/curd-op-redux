import React from "react";
import { Navigate } from "react-router-dom";

const AdminPrivate = ({ children }) => {
  const adminToken = localStorage.getItem("adminToken");

  if (!adminToken) {
    return <Navigate to="/admin" replace />;
  }
  return children;
};

export default AdminPrivate;
