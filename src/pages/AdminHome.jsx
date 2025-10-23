import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

function AdminHome() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("rol");
    navigate("/");
  };

  const usuarios = 58;
  const productos = 240;
  const ventas = 120;

  const dataBar = [
    { name: "Enero", ventas: 20 },
    { name: "Febrero", ventas: 35 },
    { name: "Marzo", ventas: 50 },
    { name: "Abril", ventas: 40 },
    { name: "Mayo", ventas: 60 },
    { name: "Junio", ventas: 70 },
  ];

  const dataPie = [
    { name: "Electrónicos", value: 40 },
    { name: "Ropa", value: 25 },
    { name: "Hogar", value: 20 },
    { name: "Otros", value: 15 },
  ];

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <div style={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={styles.dashboard}
      >
        {/* Panel lateral */}
        <div style={styles.sidebar}>
          <img
            src="https://ui-avatars.com/api/?name=Admin+General&background=4a00e0&color=fff&size=128"
            alt="Administrador"
            style={styles.avatar}
          />
          <h2 style={styles.nombre}>Admin General</h2>
          <p style={styles.cargo}>Administrador del Sistema</p>

          <button
            onClick={() => navigate("/usuarios")}
            style={styles.btnAccion}
          >
            Gestión de Usuarios
          </button>
          <button
            onClick={() => navigate("/inventario")}
            style={styles.btnAccion}
          >
            Inventario
          </button>
          <button
            onClick={() => navigate("/reportes")}
            style={styles.btnAccion}
          >
            Reportes
          </button>
          <button onClick={logout} style={styles.btnLogout}>
            Cerrar Sesión
          </button>
        </div>

        {/* Contenido principal */}
        <div style={styles.content}>
          <h1 style={styles.titulo}>Panel del Administrador</h1>
          <p style={styles.subtitulo}>
            Aquí puedes visualizar el estado general del sistema y estadísticas clave.
          </p>

          {/* Métricas rápidas */}
          <div style={styles.cardsContainer}>
            <div style={styles.card}>
              <h3>Usuarios Activos</h3>
              <p style={styles.cardNumber}>{usuarios}</p>
            </div>
            <div style={styles.card}>
              <h3>Productos en Inventario</h3>
              <p style={styles.cardNumber}>{productos}</p>
            </div>
            <div style={styles.card}>
              <h3>Ventas del Mes</h3>
              <p style={styles.cardNumber}>{ventas}</p>
            </div>
          </div>

          {/* Gráficas */}
          <div style={styles.chartsContainer}>
            <div style={styles.chartBox}>
              <h3 style={styles.chartTitle}>Ventas Mensuales</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={dataBar}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="ventas" fill="#8e2de2" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div style={styles.chartBox}>
              <h3 style={styles.chartTitle}>Distribución por Categoría</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={dataPie}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={90}
                    fill="#8884d8"
                    label
                  >
                    {dataPie.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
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
    fontFamily: "Poppins, sans-serif",
  },
  dashboard: {
    display: "flex",
    width: "90%",
    maxWidth: "1200px",
    background: "rgba(255,255,255,0.9)",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 8px 32px rgba(31,38,135,0.37)",
    border: "1px solid rgba(255,255,255,0.3)",
    color: "#333",
  },
  sidebar: {
    width: "280px",
    background: "rgba(255,255,255,0.15)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "30px 20px",
    borderRight: "1px solid rgba(255,255,255,0.2)",
    backdropFilter: "blur(10px)",
    color: "#1d1c1cff",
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
    color: "rgba(17, 16, 16, 0.8)",
    marginBottom: "25px",
  },
  btnAccion: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    background: "rgba(255,255,255,0.2)",
    border: "none",
    borderRadius: "8px",
    color: "#131212ff",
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
    color: "#0e0d0dff",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "20px",
  },
  content: {
    flex: 1,
    padding: "40px",
  },
  titulo: {
    fontSize: "2rem",
    fontWeight: "bold",
    marginBottom: "10px",
  },
  subtitulo: {
    fontSize: "1rem",
    color: "#666",
    marginBottom: "30px",
  },
  cardsContainer: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    marginBottom: "40px",
  },
  card: {
    background: "#fff",
    flex: "1 1 30%",
    margin: "10px",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  cardNumber: {
    fontSize: "2rem",
    fontWeight: "bold",
    color: "#4a00e0",
  },
  chartsContainer: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },
  chartBox: {
    flex: "1 1 45%",
    background: "#fff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    marginBottom: "20px",
  },
  chartTitle: {
    marginBottom: "10px",
    color: "#333",
  },
};

export default AdminHome;
