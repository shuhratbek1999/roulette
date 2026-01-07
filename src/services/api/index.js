import axios from "axios";
import storage from "../storage";
import { API_URL } from "../../shared/env.js";

export const api = axios.create({
  baseURL: API_URL,
  timeout: 60000
});

api.defaults.params = {};
api.defaults.headers.common["Accept"] = "application/json";
api.defaults.headers.common["Cache-Control"] = "no-cache";
api.defaults.headers.common["Content-Type"] = "application/json; charset=utf-8";

// Request interceptor - add timezone and token
api.interceptors.request.use(
  (configs) => {
    // Add token
    const token = storage.get("token");
    if (token) {
      configs.headers.Authorization = `Bearer ${token}`;
    }

    // Add timezone header
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    configs.headers["X-Client-Timezone"] = timezone;

    return configs;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error.response &&
      error.response.status === 401 &&
      window.location.pathname !== "/"
    ) {
      // Redirect to login on 401
      storage.remove("token");
      window.location.replace("/auth/login");
    }
    return Promise.reject(error);
  }
);

export default api;