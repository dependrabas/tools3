import express from 'express';
import User from '../models/User.js';
import Order from '../models/Order.js';
import Ticker from '../models/Ticker.js';
import Trade from '../models/Trade.js';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// Place order
router.post('/place-order', async (req, res) => {
  try {
    const { symbol, type, side, quantity, price } = req.body;

    if (!symbol || !type || !side || !quantity) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Get user balances
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Validate balance
    const baseSymbol = symbol.split('USDT')[0] || 'BTC';
    const quoteSymbol = 'USDT';

    if (type === 'BUY') {
      const balance = user.balances.find(b => b.symbol === quoteSymbol);
      const requiredAmount = side === 'MARKET' 
        ? quantity * 50000 
        : quantity * price;

      if (!balance || balance.available < requiredAmount) {
        return res.status(400).json({ error: 'Insufficient balance' });
      }

      balance.locked += requiredAmount;
      balance.available -= requiredAmount;
    } else {
      const balance = user.balances.find(b => b.symbol === baseSymbol);
      if (!balance || balance.available < quantity) {
        return res.status(400).json({ error: 'Insufficient balance' });
      }

      balance.locked += quantity;
      balance.available -= quantity;
    }

    // Create order
    const order = new Order({
      userId: req.userId,
      symbol,
      type,
      side,
      quantity,
      price: side === 'LIMIT' ? price : undefined,
      status: 'ACTIVE'
    });

    await order.save();
    await user.save();

    res.status(201).json({
      orderId: order._id,
      symbol,
      type,
      side,
      quantity,
      price,
      status: 'ACTIVE',
      timestamp: order.timestamp
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Cancel order
router.post('/cancel-order/:orderId', async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId);
    if (!order || order.userId.toString() !== req.userId) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (['FILLED', 'CANCELLED'].includes(order.status)) {
      return res.status(400).json({ error: 'Cannot cancel this order' });
    }

    // Refund locked amount
    const user = await User.findById(req.userId);
    if (order.type === 'BUY') {
      const quoteSymbol = 'USDT';
      const balance = user.balances.find(b => b.symbol === quoteSymbol);
      balance.locked -= order.quantity * (order.price || 50000);
      balance.available += order.quantity * (order.price || 50000);
    } else {
      const baseSymbol = order.symbol.split('USDT')[0];
      const balance = user.balances.find(b => b.symbol === baseSymbol);
      balance.locked -= order.quantity;
      balance.available += order.quantity;
    }

    order.status = 'CANCELLED';
    order.closedAt = new Date();

    await order.save();
    await user.save();

    res.json({ message: 'Order cancelled', orderId: order._id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get open orders
router.get('/open-orders', async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.userId,
      status: { $in: ['PENDING', 'ACTIVE', 'PARTIALLY_FILLED'] }
    }).sort({ timestamp: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get order history
router.get('/history', async (req, res) => {
  try {
    const { symbol, limit = 100, offset = 0 } = req.query;

    const query = { userId: req.userId, status: { $in: ['FILLED', 'CANCELLED'] } };
    if (symbol) query.symbol = symbol;

    const orders = await Order.find(query)
      .sort({ closedAt: -1 })
      .skip(parseInt(offset))
      .limit(parseInt(limit));

    const total = await Order.countDocuments(query);

    res.json({ orders, total });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get trades
router.get('/trades', async (req, res) => {
  try {
    const { symbol, limit = 100, offset = 0 } = req.query;

    const query = {
      $or: [
        { buyerId: req.userId },
        { sellerId: req.userId }
      ]
    };
    if (symbol) query.symbol = symbol;

    const trades = await Trade.find(query)
      .sort({ timestamp: -1 })
      .skip(parseInt(offset))
      .limit(parseInt(limit));

    const total = await Trade.countDocuments(query);

    res.json({ trades, total });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
