import React from "react";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";

const LogoutButton = () => {
  const { logout, user } = useAuth();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
      onClick={logout}
      className="mt-4 px-5 py-2 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-semibold rounded-xl shadow-md hover:shadow-pink-300/40 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
    >
      {user ? `Cerrar sesión (${user.role})` : "Cerrar sesión"}
    </motion.button>
  );
};

export default LogoutButton;
