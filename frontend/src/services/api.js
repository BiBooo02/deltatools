import axios from "axios";
import { useAuthStore } from "../stores/auth";

const api = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const authStore = useAuthStore();
    if (authStore.sessionId) {
      config.headers.Authorization = `Bearer ${authStore.sessionId}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // A 401 from /login means wrong credentials (the form shows the error),
    // and one from /logout means the session is already gone.
    const isAuthCall = ["/login", "/logout"].includes(error.config?.url);
    if (error.response?.status === 401 && !isAuthCall) {
      const authStore = useAuthStore();
      authStore.logout();
      window.location.href = "/admin/login";
    }
    return Promise.reject(error);
  }
);

export default api;
