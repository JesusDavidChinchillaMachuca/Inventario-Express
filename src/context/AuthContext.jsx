import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  // Estado inicial desde localStorage
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ie_user")) || null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem("ie_token"));
  const [loading, setLoading] = useState(false);

  // 🔹 Guarda sesión en localStorage
  const saveSession = (userObj, jwt) => {
    setUser(userObj);
    setToken(jwt);
    localStorage.setItem("ie_user", JSON.stringify(userObj));
    localStorage.setItem("ie_token", jwt);
  };

  // 🔹 Limpia sesión
  const clearSession = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("ie_user");
    localStorage.removeItem("ie_token");
  };

  // 🔹 Login con validación por rol
  const login = async ({ email, password, role }) => {
    setLoading(true);
    try {
      // Petición al backend
      const res = await api.post("/api/auth/login", { email, password });
      const { token: jwt, user: userObj } = res.data ?? res;

      // Usuario desactivado
      if (userObj && userObj.active === false) {
        setLoading(false);
        return { ok: false, message: "Usuario desactivado" };
      }

      // Guarda sesión
      saveSession(userObj, jwt);

      // Redirección por rol (del backend o formulario)
      const rolFinal = userObj?.role || role;

      if (rolFinal === "ADMIN") {
        navigate("/admin", { replace: true });
      } else if (rolFinal === "EMPLEADO") {
        navigate("/empleado", { replace: true });
      } else {
        setLoading(false);
        return { ok: false, message: "Rol no válido" };
      }

      setLoading(false);
      return { ok: true };
    } catch (error) {
      setLoading(false);
      return { ok: false, message: "Credenciales inválidas" };
    }
  };

  // 🔹 Cerrar sesión
  const logout = () => {
    clearSession();
    navigate("/login", { replace: true });
  };

  // 🔹 Verificar sesión activa
  const checkSession = async () => {
    if (!token) return;
    try {
      const res = await api.get("/api/auth/me");
      const userObj = res.data?.user ?? res.data;
      if (userObj) {
        setUser(userObj);
        localStorage.setItem("ie_user", JSON.stringify(userObj));
      } else {
        clearSession();
      }
    } catch {
      clearSession();
    }
  };

  useEffect(() => {
    checkSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook personalizado
export const useAuth = () => useContext(AuthContext);

