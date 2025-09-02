// src/components/ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

function isTokenValid(token) {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return false;
    const payload = JSON.parse(atob(parts[1]));
    if (!payload?.exp) return true;
    return payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("access");
  if (!token || !isTokenValid(token)) {
    localStorage.clear();
    return <Navigate to="/login" replace />;
  }
  return children;
}
