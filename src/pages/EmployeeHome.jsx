import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function EmployeeHome() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("rol");
    navigate("/");
  };

  const cambiarClave = () => {
    alert("Funcionalidad para cambiar clave próximamente...");
  };

  const editarPerfil = () => {
    alert("Funcionalidad para editar perfil próximamente...");
  };

  // 🔹 Ejemplo de tareas o datos del empleado
  const tareas = [
    { id: 1, descripcion: "Revisar inventario de bodega", estado: "Pendiente", fecha: "2025-10-22" },
    { id: 2, descripcion: "Actualizar productos vencidos", estado: "En progreso", fecha: "2025-10-23" },
    { id: 3, descripcion: "Registrar nuevos ingresos", estado: "Completado", fecha: "2025-10-20" },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.overlay}></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={styles.dashboard}
      >
        {/* Panel lateral */}
        <div style={styles.sidebar}>
          <img
            src="https://ui-avatars.com/api/?name=Juan+Perez&background=8e2de2&color=fff&size=128"
            alt="Empleado"
            style={styles.avatar}
          />
          <h2 style={styles.nombre}>Juan Pérez</h2>
          <p style={styles.cargo}>Empleado de Bodega</p>

          <button onClick={editarPerfil} style={styles.btnAccion}>
            Editar Perfil
          </button>
          <button onClick={cambiarClave} style={styles.btnAccion}>
            Cambiar Clave
          </button>
          <button onClick={logout} style={styles.btnLogout}>
            Cerrar Sesión
          </button>
        </div>

        {/* Contenido principal */}
        <div style={styles.content}>
          <h1 style={styles.titulo}>Panel del Empleado</h1>
          <p style={styles.subtitulo}>Aquí encontrarás información relevante sobre tus tareas y actividades.</p>

          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>ID</th>
                  <th style={styles.th}>Descripción</th>
                  <th style={styles.th}>Estado</th>
                  <th style={styles.th}>Fecha</th>
                </tr>
              </thead>
              <tbody>
                {tareas.map((t) => (
                  <tr key={t.id}>
                    <td style={styles.td}>{t.id}</td>
                    <td style={styles.td}>{t.descripcion}</td>
                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.estado,
                          backgroundColor:
                            t.estado === "Completado"
                              ? "#4CAF50"
                              : t.estado === "En progreso"
                              ? "#FFC107"
                              : "#F44336",
                        }}
                      >
                        {t.estado}
                      </span>
                    </td>
                    <td style={styles.td}>{t.fecha}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #8e2de2, #4a00e0)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    fontFamily: "Poppins, sans-serif",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    backgroundColor: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(10px)",
  },
  dashboard: {
    display: "flex",
    width: "90%",
    maxWidth: "1100px",
    background: "rgba(255,255,255,0.2)",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 8px 32px rgba(31,38,135,0.37)",
    border: "1px solid rgba(255,255,255,0.3)",
    color: "#fff",
    zIndex: 10,
  },
  sidebar: {
    width: "280px",
    background: "rgba(255,255,255,0.15)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "30px 20px",
    borderRight: "1px solid rgba(255,255,255,0.2)",
  },
  avatar: {
    width: "110px",
    height: "110px",
    borderRadius: "50%",
    marginBottom: "15px",
    border: "2px solid rgba(255,255,255,0.5)",
  },
  nombre: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    marginBottom: "5px",
  },
  cargo: {
    fontSize: "0.9rem",
    color: "rgba(255,255,255,0.8)",
    marginBottom: "25px",
  },
  btnAccion: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    background: "rgba(255,255,255,0.2)",
    border: "none",
    borderRadius: "8px",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  },
  btnLogout: {
    width: "100%",
    padding: "10px",
    background: "linear-gradient(to right, #ff416c, #ff4b2b)",
    border: "none",
    borderRadius: "8px",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "20px",
  },
  content: {
    flex: 1,
    padding: "40px",
    background: "rgba(255,255,255,0.9)",
    color: "#333",
  },
  titulo: {
    fontSize: "2rem",
    fontWeight: "bold",
    marginBottom: "10px",
    color: "#333",
  },
  subtitulo: {
    fontSize: "1rem",
    color: "#666",
    marginBottom: "30px",
  },
  tableContainer: {
    overflowX: "auto",
    borderRadius: "10px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "#fff",
  },
  th: {
    backgroundColor: "#f5f5f5",
    textAlign: "left",
    padding: "12px",
    fontWeight: "bold",
  },
  td: {
    padding: "12px",
    borderBottom: "1px solid #ddd",
  },
  estado: {
    padding: "5px 10px",
    borderRadius: "8px",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "0.85rem",
  },
};

export default EmployeeHome;
