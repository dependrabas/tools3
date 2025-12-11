import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';

// Import routes
import authRoutes from './routes/auth.js';
import tradingRoutes from './routes/trading.js';
import marketRoutes from './routes/market.js';
import walletRoutes from './routes/wallet.js';
import orderRoutes from './routes/orders.js';

// Import middleware
import { errorHandler } from './middleware/errorHandler.js';
import { authMiddleware } from './middleware/auth.js';

// Load environment variables
dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/binance-clone', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('MongoDB connected');
}).catch(err => {
  console.error('MongoDB connection error:', err);
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/market', marketRoutes);
app.use('/api/trading', authMiddleware, tradingRoutes);
app.use('/api/wallet', authMiddleware, walletRoutes);
app.use('/api/orders', authMiddleware, orderRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use(errorHandler);

// WebSocket events for real-time data
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  socket.on('subscribe_ticker', (symbol) => {
    socket.join(`ticker_${symbol}`);
    console.log(`Client subscribed to ${symbol}`);
  });

  socket.on('unsubscribe_ticker', (symbol) => {
    socket.leave(`ticker_${symbol}`);
    console.log(`Client unsubscribed from ${symbol}`);
  });

  socket.on('subscribe_trades', (symbol) => {
    socket.join(`trades_${symbol}`);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Export io for use in other modules
app.locals.io = io;

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
export { io };
