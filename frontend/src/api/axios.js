import axios from 'axios';
import { storage } from '../utils/storage';

// One shared Axios instance for every request to the backend.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

// Add the JWT token to every request automatically.
api.interceptors.request.use((config) => {
  const token = storage.getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// AuthContext registers a handler here so an expired token logs the user out.
let unauthorizedHandler = null;
export const setUnauthorizedHandler = (handler) => {
  unauthorizedHandler = handler;
};

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url || '';
    const isAuthForm = url.includes('/auth/login') || url.includes('/auth/register');
    if (status === 401 && !isAuthForm && unauthorizedHandler) unauthorizedHandler();
    return Promise.reject(error);
  },
);

// Turns any Axios error into a short message we can show to the user.
export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  if (!error?.response) return 'Cannot connect to the server. Please check that the backend is running.';
  const data = error.response.data || {};
  if (Array.isArray(data.errors) && data.errors.length) {
    return data.errors[0].msg || data.errors[0].message || data.message || fallback;
  }
  return data.message || fallback;
}

// Field errors from express-validator: [{ path: 'email', msg: '...' }]
export function getFieldErrors(error) {
  const list = error?.response?.data?.errors;
  if (!Array.isArray(list)) return {};
  return list.reduce((acc, item) => {
    const field = item.path || item.param || item.field;
    if (field && !acc[field]) acc[field] = item.msg || item.message;
    return acc;
  }, {});
}

export default api;
