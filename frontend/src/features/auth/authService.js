import axios from "axios";

const API_URL = "http://localhost:5000/auth/"; 

// REGISTER USER
const register = async (userData) => {
  const response = await axios.post(API_URL + "register", userData);
  return response.data;
};

// LOGIN USER
const login = async (userData) => {
  const response = await axios.post(API_URL + "login", userData);
  return response.data;
};

// LOGOUT USER
const logout = () => {
  localStorage.removeItem("user");
};

const authService = {
  register,
  login,
  logout,
};

export default authService;
