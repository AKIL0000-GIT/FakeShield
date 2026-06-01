import axios from 'axios';

const API_BASE = 'http://127.0.0.1:5000';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

export const predictNews = async (text) => {
  const response = await api.post('/predict', { text });
  return response.data;
};

export default api;
