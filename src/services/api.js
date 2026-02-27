import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

export const authService = {
  signin: (email, password) =>
    axios.post(`${API_BASE}/auth/signin`, { email, password }),
  signup: (userData) =>
    axios.post(`${API_BASE}/auth/signup`, userData),
};

export const propertyService = {
  getAll: (token) =>
    axios.get(`${API_BASE}/properties`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  getById: (id, token) =>
    axios.get(`${API_BASE}/properties/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
};

export const paymentService = {
  createPayment: (data, token) =>
    axios.post(`${API_BASE}/payments/create`, data, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  getHistory: (token) =>
    axios.get(`${API_BASE}/payments/history`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
};

export default {
  authService,
  propertyService,
  paymentService,
};
