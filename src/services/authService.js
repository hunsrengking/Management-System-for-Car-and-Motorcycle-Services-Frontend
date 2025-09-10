import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const login = async (username, password) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/login`, {
      username,
      password,
    });

    return response.data; // return token or user data
  } catch (error) {
    throw error.response ? error.response.data : { message: "Server error" };
  }
};
