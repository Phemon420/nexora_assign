import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_REACT_BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authAPI = {
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  login: async (userData) => {
    const response = await api.post('/auth/login', userData);
    return response.data;
  },
};

export default api;