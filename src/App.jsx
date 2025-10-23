import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import UserManagementPage from "./pages/UserManagementPage";
import AdminHome from "./pages/AdminHome";
import EmployeeHome from "./pages/EmployeeHome";
import InicioPage from "./pages/InicioPage";


function App() {
  return (
    <Router>
      <Routes>
        {/* Página de inicio de sesión */}
        <Route path="/" element={<LoginPage />} />

        {/* Página de registro */}
        <Route path="/register" element={<RegisterPage />} />

        {/* Panel general de inicio (opcional) */}
        <Route path="/inicio" element={<InicioPage />} />

        {/* Panel del Administrador */}
        <Route path="/admin" element={<AdminHome />} />

        {/* Panel del Empleado */}
        <Route path="/empleado" element={<EmployeeHome />} />

        {/* Página de gestión de usuarios */}
        <Route path="/usuarios" element={<UserManagementPage />} />

        {/* Redirección por defecto */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;

