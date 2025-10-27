import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ allowedRoles }) => {
  const { user } = useAuth();

  // 🔒 Si no hay sesión, enviar al login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 🔒 Si hay roles permitidos y el usuario no tiene uno de ellos
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirección según el rol del usuario actual
    if (user.role === "ADMIN") {
      return <Navigate to="/admin" replace />;
    } else if (user.role === "EMPLEADO") {
      return <Navigate to="/empleado" replace />;
    } else {
      // Si el rol no coincide con ninguno conocido
      return <Navigate to="/login" replace />;
    }
  }

  // ✅ Si pasa las validaciones, renderiza la ruta interna
  return <Outlet />;
};

export default ProtectedRoute;
