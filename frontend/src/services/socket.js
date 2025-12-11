import { io } from 'socket.io-client';

let socket = null;

export const connectSocket = () => {
  if (!socket) {
    socket = io('http://localhost:5000', {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5
    });
  }
  return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export const subscribeTicker = (symbol) => {
  const s = connectSocket();
  s.emit('subscribe_ticker', symbol);
};

export const unsubscribeTicker = (symbol) => {
  const s = getSocket();
  if (s) s.emit('unsubscribe_ticker', symbol);
};

export const onTickerUpdate = (symbol, callback) => {
  const s = getSocket();
  if (s) s.on(`ticker_${symbol}`, callback);
};

export const onTradeUpdate = (symbol, callback) => {
  const s = getSocket();
  if (s) s.on(`trade_${symbol}`, callback);
};
