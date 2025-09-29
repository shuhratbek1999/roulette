import axios from "axios";
import { API_URL, ENV } from './../shared/env';


console.log("API_URL:", API_URL); // bunda endi https://baas-api.w2w.uz chiqishi kerak
console.log("ENV:", ENV);

const jwtAxios = axios.create({
  baseURL: `${API_URL}/api/v1`, //YOUR_API_URL HERE
  headers: {
    "Content-Type": "application/json",
    "ngrok-skip-browser-warning": "69420",
  },
});

jwtAxios.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response.status === 401) {
      localStorage.removeItem("token");
      window.location.replace("/");
    }

    return Promise.reject(err);
  }
);

export const setAuthToken = (token) => {
  if (token) {
    jwtAxios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    localStorage.setItem("token", token);
  } else {
    delete jwtAxios.defaults.headers.common["Authorization"];
    localStorage.removeItem("token");
  }
};


export const setSiteId = (site_id) => {
  if (setSiteId) {
    jwtAxios.defaults.params = {site_id};
    localStorage.setItem("site_id", site_id);
  } else {
    delete jwtAxios.defaults.params?.site_id;
    localStorage.removeItem("site_id");
  }
};

export default jwtAxios;
