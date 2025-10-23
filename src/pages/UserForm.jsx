// src/pages/UserForm.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const UserForm = ({ user, onSave, onCancel }) => {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    rol: "Empleado",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) setForm(user);
  }, [user]);

  const validate = () => {
    const newErrors = {};
    if (!form.nombre.trim()) newErrors.nombre = "El nombre es obligatorio.";
    if (!form.correo.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/))
      newErrors.correo = "Correo inválido.";
    if (!form.rol) newErrors.rol = "Selecciona un rol.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (validate()) onSave(form);
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-lg w-96"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <h2 className="text-xl font-semibold mb-4 text-gray-700">
          {user ? "Editar Usuario" : "Nuevo Usuario"}
        </h2>

        <div className="mb-3">
          <label className="block mb-1 text-sm font-medium">Nombre</label>
          <input
            type="text"
            value={form.nombre}
            onChange={e => setForm({ ...form, nombre: e.target.value })}
            className="border rounded-lg px-3 py-2 w-full"
          />
          {errors.nombre && <p className="text-red-500 text-sm">{errors.nombre}</p>}
        </div>

        <div className="mb-3">
          <label className="block mb-1 text-sm font-medium">Correo</label>
          <input
            type="email"
            value={form.correo}
            onChange={e => setForm({ ...form, correo: e.target.value })}
            className="border rounded-lg px-3 py-2 w-full"
          />
          {errors.correo && <p className="text-red-500 text-sm">{errors.correo}</p>}
        </div>

        <div className="mb-4">
          <label className="block mb-1 text-sm font-medium">Rol</label>
          <select
            value={form.rol}
            onChange={e => setForm({ ...form, rol: e.target.value })}
            className="border rounded-lg px-3 py-2 w-full"
          >
            <option value="Empleado">Empleado</option>
            <option value="Admin">Admin</option>
          </select>
          {errors.rol && <p className="text-red-500 text-sm">{errors.rol}</p>}
        </div>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Guardar
          </button>
        </div>
      </motion.form>
    </motion.div>
  );
};

export default UserForm;
