import axios from 'axios';

const baseUrl = (import.meta.env.VITE_API_URL || 'https://studynook-server.onrender.com/').replace(/\/$/, '');

const api = axios.create({
  baseURL: `${baseUrl}/api`,
  withCredentials: true,
});

export default api;
