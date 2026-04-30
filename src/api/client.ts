import axios from "axios";

// Si en algun momento despliegas el backend en otro host, cambia aqui
// (o muevelo a una variable de entorno con import.meta.env).
export const api = axios.create({
  baseURL: "http://localhost:8005",
  timeout: 600_000, // 10 min — la ingesta de videos puede tardar
});
