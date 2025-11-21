import axios from "axios";
const API = import.meta.env.VITE_API_URL;
const client = axios.create({
  baseURL: API,
  headers: {
    "Content-Type": "application/json",
  },
});
client.interceptors.request.use((config) => {
  const user = localStorage.getItem("user");

  if (user) {
    const token = JSON.parse(user).token;
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default client;
