import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function UserManagementPage() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([
    {
      id: 1,
      nombre: "Juan Pérez",
      correo: "juan@example.com",
      rol: "Administrador",
      password: "123456",
    },
    {
      id: 2,
      nombre: "Ana Gómez",
      correo: "ana@example.com",
      rol: "Empleado",
      password: "654321",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    rol: "",
    password: "",
  });

  const handleOpenModal = (user = null) => {
    setEditingUser(user);
    if (user) {
      setFormData({
        nombre: user.nombre,
        correo: user.correo,
        rol: user.rol,
        password: user.password || "",
      });
    } else {
      setFormData({ nombre: "", correo: "", rol: "", password: "" });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingUser(null);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSaveUser = () => {
    if (!formData.nombre || !formData.correo || !formData.rol || !formData.password) {
      alert("Por favor completa todos los campos, incluida la contraseña");
      return;
    }

    if (editingUser) {
      setUsers(
        users.map((u) => (u.id === editingUser.id ? { ...u, ...formData } : u))
      );
    } else {
      setUsers([...users, { id: Date.now(), ...formData }]);
    }
    handleCloseModal();
  };

  const handleDeleteClick = (user) => {
    setUserToDelete(user);
    setShowConfirm(true);
  };

  const confirmDelete = () => {
    setUsers(users.filter((u) => u.id !== userToDelete.id));
    setShowConfirm(false);
  };

  const cancelDelete = () => {
    setUserToDelete(null);
    setShowConfirm(false);
  };

  const volverInicio = () => {
    navigate("/admin");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #8e2de2, #4a00e0)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          background: "rgba(255, 255, 255, 0.1)",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 0 20px rgba(0,0,0,0.3)",
          backdropFilter: "blur(12px)",
          width: "85%",
          maxWidth: "900px",
          color: "white",
        }}
      >
        <h2 style={{ textAlign: "center", fontSize: "1.8rem", marginBottom: "25px" }}>
          Gestión de Usuarios
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "20px",
          }}
        >
          <button
            onClick={() => handleOpenModal()}
            style={{
              background: "linear-gradient(to right, #ff416c, #ff4b2b)",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              color: "#fff",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            + Crear Usuario
          </button>

          <button
            onClick={volverInicio}
            style={{
              background: "linear-gradient(to right, #434343, #000000)",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              color: "#fff",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Volver al inicio
          </button>
        </div>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "left",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "rgba(255,255,255,0.2)" }}>
              <th style={{ padding: "12px" }}>Nombre</th>
              <th style={{ padding: "12px" }}>Correo</th>
              <th style={{ padding: "12px" }}>Rol</th>
              <th style={{ padding: "12px" }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                <td style={{ padding: "10px" }}>{u.nombre}</td>
                <td style={{ padding: "10px" }}>{u.correo}</td>
                <td style={{ padding: "10px" }}>{u.rol}</td>
                <td style={{ padding: "10px" }}>
                  <button
                    onClick={() => handleOpenModal(u)}
                    style={{
                      background: "#f1c40f",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      marginRight: "6px",
                      color: "#000",
                      fontWeight: "bold",
                    }}
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDeleteClick(u)}
                    style={{
                      background: "#e74c3c",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      color: "#fff",
                      fontWeight: "bold",
                    }}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 🟣 MODAL CREAR/EDITAR */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "rgba(138, 43, 226, 0.95)",
              backdropFilter: "blur(10px)",
              padding: "30px",
              borderRadius: "15px",
              boxShadow: "0 0 25px rgba(0,0,0,0.5)",
              width: "400px",
              color: "white",
            }}
          >
            <h3 style={{ textAlign: "center", marginBottom: "20px" }}>
              {editingUser ? "Editar Usuario" : "Crear Usuario"}
            </h3>

            <label>Nombre</label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleInputChange}
              style={{
                width: "100%",
                marginBottom: "10px",
                padding: "10px",
                borderRadius: "8px",
                border: "none",
                background: "white",
                color: "#000",
                fontWeight: "500",
              }}
            />

            <label>Correo</label>
            <input
              type="email"
              name="correo"
              value={formData.correo}
              onChange={handleInputChange}
              style={{
                width: "100%",
                marginBottom: "10px",
                padding: "10px",
                borderRadius: "8px",
                border: "none",
                background: "white",
                color: "#000",
                fontWeight: "500",
              }}
            />

            <label>Contraseña</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="********"
              style={{
                width: "100%",
                marginBottom: "10px",
                padding: "10px",
                borderRadius: "8px",
                border: "none",
                background: "white",
                color: "#000",
                fontWeight: "500",
              }}
            />

            <label>Rol</label>
            <select
              name="rol"
              value={formData.rol}
              onChange={handleInputChange}
              style={{
                width: "100%",
                marginBottom: "20px",
                padding: "10px",
                borderRadius: "8px",
                border: "none",
                background: "white",
                color: "#000",
                fontWeight: "500",
              }}
            >
              <option value="">Seleccione un rol</option>
              <option value="Administrador">Administrador</option>
              <option value="Empleado">Empleado</option>
            </select>

            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <button
                onClick={handleSaveUser}
                style={{
                  background: "linear-gradient(to right, #ff416c, #ff4b2b)",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                {editingUser ? "Guardar Cambios" : "Guardar"}
              </button>
              <button
                onClick={handleCloseModal}
                style={{
                  background: "#333",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ⚠️ MODAL CONFIRMACIÓN */}
      {showConfirm && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "rgba(138, 43, 226, 0.95)",
              backdropFilter: "blur(10px)",
              padding: "30px",
              borderRadius: "15px",
              boxShadow: "0 0 25px rgba(0,0,0,0.5)",
              width: "400px",
              color: "white",
              textAlign: "center",
            }}
          >
            <h3>¿Estás seguro de eliminar este usuario?</h3>
            <p style={{ marginBottom: "20px" }}>{userToDelete?.nombre}</p>
            <div style={{ display: "flex", justifyContent: "space-around" }}>
              <button
                onClick={confirmDelete}
                style={{
                  background: "linear-gradient(to right, #ff416c, #ff4b2b)",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Sí, eliminar
              </button>
              <button
                onClick={cancelDelete}
                style={{
                  background: "#333",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserManagementPage;
