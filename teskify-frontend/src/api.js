// api.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // ⚠️ ton backend tourne sur 5000, pas 5173
});

// ajouter le token automatiquement
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
