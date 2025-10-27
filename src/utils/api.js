import axios from "axios";

// 🔹 Configuración base del cliente Axios
const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:8080",
  timeout: 7000, // un poco más alto para evitar timeouts
});

// 🔹 Agregar token JWT automáticamente a las peticiones
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("ie_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// =========================================================
// MOCK LOCAL (solo se usa si el backend no responde)
// =========================================================
const mockUsers = [
  { id: 1, email: "admin@ie.com", password: "admin123", role: "ADMIN", active: true },
  { id: 2, email: "empleado@ie.com", password: "empleado123", role: "EMPLEADO", active: true },
  { id: 3, email: "bloqueado@ie.com", password: "123456", role: "EMPLEADO", active: false },
];

// =========================================================
// FUNCIONES DE PETICIÓN
// =========================================================

// 🔸 POST (con fallback a mock local)
const post = async (url, data) => {
  try {
    const response = await apiClient.post(url, data);
    return response;
  } catch (err) {
    // Solo activar mock si backend no responde y es login
    if (url.includes("/auth/login")) {
      const found = mockUsers.find(
        (u) => u.email === data.email && u.password === data.password
      );

      if (found) {
        return { data: { token: "FAKE-TOKEN", user: found } };
      } else {
        return Promise.reject({ response: { data: { message: "Credenciales inválidas" } } });
      }
    }
    throw err;
  }
};

// 🔸 GET (con fallback para sesión actual)
const get = async (url) => {
  try {
    const response = await apiClient.get(url);
    return response;
  } catch (err) {
    if (url.includes("/auth/me")) {
      const user = JSON.parse(localStorage.getItem("ie_user"));
      if (user) return { data: { user } };
    }
    throw err;
  }
};

// =========================================================
// EXPORTACIÓN
// =========================================================
export default { post, get };
