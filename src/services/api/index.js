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

api.interceptors.request.use(
  configs => {
    configs.headers.Authorization = `Bearer ${storage.get("token")}`;
    return configs;
  },
  error => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  response => response,
  error => {
    if (
      error.response &&
      error.response.status === 401 &&
      window.location.pathname !== "/"
    ) {
    //   storage.remove("token");
    //   storage.remove("refresh_token");
    //   window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

export default api;
