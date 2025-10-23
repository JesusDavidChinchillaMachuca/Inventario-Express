import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const RegisterPage = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 overflow-hidden">
      <div className="absolute inset-0 backdrop-blur-md bg-white/10"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md p-8 bg-white/20 border border-white/30 rounded-2xl shadow-2xl text-white backdrop-blur-xl"
      >
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl font-extrabold text-center mb-8 drop-shadow-lg"
        >
          Crear cuenta
        </motion.h1>

        <form className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <label className="block text-sm font-semibold mb-1">Nombre completo</label>
            <input
              type="text"
              placeholder="Tu nombre"
              className="w-full px-4 py-2 bg-white/30 border border-white/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 placeholder-white/70 text-white"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <label className="block text-sm font-semibold mb-1">Correo electrónico</label>
            <input
              type="email"
              placeholder="usuario@correo.com"
              className="w-full px-4 py-2 bg-white/30 border border-white/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 placeholder-white/70 text-white"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <label className="block text-sm font-semibold mb-1">Contraseña</label>
            <input
              type="password"
              placeholder="********"
              className="w-full px-4 py-2 bg-white/30 border border-white/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 placeholder-white/70 text-white"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <label className="block text-sm font-semibold mb-1">Confirmar contraseña</label>
            <input
              type="password"
              placeholder="********"
              className="w-full px-4 py-2 bg-white/30 border border-white/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 placeholder-white/70 text-white"
            />
          </motion.div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="w-full py-2 mt-4 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-xl font-bold shadow-lg hover:shadow-pink-300/40"
          >
            Registrarme
          </motion.button>
        </form>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-sm mt-6 text-white/80"
        >
          ¿Ya tienes cuenta?{" "}
          <Link
            to="/"
            className="text-pink-300 hover:underline hover:text-white transition"
          >
            Inicia sesión
          </Link>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default RegisterPage;
