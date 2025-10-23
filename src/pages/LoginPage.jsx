import React from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // 🔹 Aquí iría la lógica de autenticación real (por ahora solo ejemplo)
    const selectedRole = e.target.role.value;

    // Redirección según el rol
    if (selectedRole === "ADMIN") {
      navigate("/admin");
    } else if (selectedRole === "EMPLEADO") {
      navigate("/empleado");
    } else {
      alert("Por favor selecciona un rol válido.");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 overflow-hidden">
      {/* Fondo con desenfoque */}
      <div className="absolute inset-0 backdrop-blur-md bg-white/10"></div>

      {/* Contenedor animado */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md p-8 bg-white/20 border border-white/30 rounded-2xl shadow-2xl text-white backdrop-blur-xl"
      >
        {/* Título */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl font-extrabold text-center mb-8 drop-shadow-lg"
        >
          Inventario<span className="text-pink-300">Express</span>
        </motion.h1>

        {/* Formulario */}
        <form className="space-y-6" onSubmit={handleLogin}>
          {/* Correo */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <label className="block text-sm font-semibold mb-1">Correo</label>
            <input
              type="email"
              name="email"
              placeholder="usuario@correo.com"
              className="w-full px-4 py-2 bg-white/30 border border-white/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 placeholder-white/70 text-white"
              required
            />
          </motion.div>

          {/* Contraseña */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <label className="block text-sm font-semibold mb-1">Contraseña</label>
            <input
              type="password"
              name="password"
              placeholder="********"
              className="w-full px-4 py-2 bg-white/30 border border-white/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 placeholder-white/70 text-white"
              required
            />
          </motion.div>

          {/* Rol */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <label className="block text-sm font-semibold mb-1">Rol</label>
            <select
              name="role"
              className="w-full px-4 py-2 bg-white/90 border border-pink-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-800"
              required
            >
              <option value="">Selecciona un rol</option>
              <option value="ADMIN">Administrador</option>
              <option value="EMPLEADO">Empleado</option>
            </select>
          </motion.div>

          {/* Botón de iniciar sesión */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="w-full py-2 mt-4 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-xl font-bold shadow-lg hover:shadow-pink-300/40"
          >
            Iniciar sesión
          </motion.button>
        </form>

        {/* Enlace de registro */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-sm mt-6 text-white/80"
        >
          ¿No tienes cuenta?{" "}
          <Link
            to="/register"
            className="text-pink-300 hover:underline hover:text-white transition"
          >
            Regístrate aquí
          </Link>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default LoginPage;
