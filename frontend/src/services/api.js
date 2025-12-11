import axios from 'axios';

const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (email, username, password) =>
    api.post('/auth/register', { email, username, password }),
  login: (email, password) =>
    api.post('/auth/login', { email, password })
};

export const marketAPI = {
  getTickers: () => api.get('/market/tickers'),
  getTicker: (symbol) => api.get(`/market/ticker/${symbol}`),
  getTrades: (symbol, limit = 100) =>
    api.get(`/market/trades/${symbol}`, { params: { limit } }),
  getOrderBook: (symbol, depth = 20) =>
    api.get(`/market/orderbook/${symbol}`, { params: { depth } }),
  getCandles: (symbol, interval = '1h', limit = 100) =>
    api.get(`/market/candles/${symbol}`, { params: { interval, limit } })
};

export const tradingAPI = {
  getPairs: () => api.get('/trading/pairs'),
  placeOrder: (symbol, type, side, quantity, price) =>
    api.post('/trading/place-order', { symbol, type, side, quantity, price }),
  cancelOrder: (orderId) => api.post(`/trading/cancel-order/${orderId}`),
  getOpenOrders: () => api.get('/trading/open-orders'),
  getHistory: (symbol, limit, offset) =>
    api.get('/trading/history', { params: { symbol, limit, offset } }),
  getTrades: (symbol, limit, offset) =>
    api.get('/trading/trades', { params: { symbol, limit, offset } })
};

export const walletAPI = {
  getBalances: () => api.get('/wallet/balances'),
  deposit: (symbol, amount) =>
    api.post('/wallet/deposit', { symbol, amount }),
  withdraw: (symbol, amount, address) =>
    api.post('/wallet/withdraw', { symbol, amount, address })
};

export default api;
