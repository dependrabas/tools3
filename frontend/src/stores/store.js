import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('user')) || null,
  token: localStorage.getItem('token') || null,

  setUser: (user) => {
    set({ user });
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  },

  setToken: (token) => {
    set({ token });
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  },

  logout: () => {
    set({ user: null, token: null });
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }
}));

export const useTradingStore = create((set) => ({
  selectedSymbol: 'BTCUSDT',
  orderType: 'LIMIT',
  orderSide: 'BUY',
  tickers: {},
  orders: [],

  setSelectedSymbol: (symbol) => set({ selectedSymbol: symbol }),
  setOrderType: (type) => set({ orderType: type }),
  setOrderSide: (side) => set({ orderSide: side }),
  setTickers: (tickers) => set({ tickers }),
  setOrders: (orders) => set({ orders })
}));

export const useWalletStore = create((set) => ({
  balances: [],
  totalValue: 0,

  setBalances: (balances) => set({ balances }),
  setTotalValue: (value) => set({ totalValue: value })
}));
