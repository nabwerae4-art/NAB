import axios from 'axios';

const configured = String(import.meta.env.VITE_API_URL || '').trim().replace(/\/$/, '');
const baseURL = configured || (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' ? 'http://localhost:10000/api' : '/api');

export const api = axios.create({ baseURL, timeout: 20000 });

api.interceptors.request.use(config => {
  const token = localStorage.getItem('zubi_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('zubi_token');
      localStorage.removeItem('zubi_user');
      if (!window.location.pathname.endsWith('/')) window.location.assign('/');
    }
    return Promise.reject(error);
  }
);
