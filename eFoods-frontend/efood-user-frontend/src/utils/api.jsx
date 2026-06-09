import axios from 'axios';

// Order Service (Cart + Auth + Orders) — port 5002
const API = axios.create({
  baseURL: 'http://localhost:5002/api',
  withCredentials: true,
});

// Payment Service — port 5004
export const PaymentAPI = axios.create({
  baseURL: 'http://localhost:5004/api',
  withCredentials: true,
});

export default API;