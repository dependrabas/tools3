import express from 'express';
import Ticker from '../models/Ticker.js';
import Trade from '../models/Trade.js';

const router = express.Router();

// Get all tickers
router.get('/tickers', async (req, res) => {
  try {
    const tickers = await Ticker.find().sort({ marketCap: -1 }).limit(100);
    res.json(tickers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single ticker
router.get('/ticker/:symbol', async (req, res) => {
  try {
    const ticker = await Ticker.findOne({ symbol: req.params.symbol });
    if (!ticker) {
      return res.status(404).json({ error: 'Ticker not found' });
    }
    res.json(ticker);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get trades for symbol
router.get('/trades/:symbol', async (req, res) => {
  try {
    const { limit = 100 } = req.query;
    const trades = await Trade.find({ symbol: req.params.symbol })
      .sort({ timestamp: -1 })
      .limit(parseInt(limit));
    res.json(trades);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get order book (simulated)
router.get('/orderbook/:symbol', async (req, res) => {
  try {
    const { depth = 20 } = req.query;
    
    // Simulated order book
    const orderBook = {
      symbol: req.params.symbol,
      bids: Array.from({ length: depth }, (_, i) => [
        (50000 - i * 10).toString(),
        (Math.random() * 5).toString()
      ]),
      asks: Array.from({ length: depth }, (_, i) => [
        (50000 + i * 10).toString(),
        (Math.random() * 5).toString()
      ])
    };
    
    res.json(orderBook);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get candlestick data
router.get('/candles/:symbol', async (req, res) => {
  try {
    const { interval = '1h', limit = 100 } = req.query;
    
    // Simulated candlestick data
    const candles = Array.from({ length: limit }, (_, i) => {
      const basePrice = 50000;
      const open = basePrice + (Math.random() - 0.5) * 1000;
      const close = open + (Math.random() - 0.5) * 500;
      
      return {
        openTime: Date.now() - (limit - i) * 3600000,
        open: parseFloat(open.toFixed(2)),
        high: Math.max(open, close) + Math.random() * 200,
        low: Math.min(open, close) - Math.random() * 200,
        close: parseFloat(close.toFixed(2)),
        volume: (Math.random() * 1000).toFixed(2)
      };
    });
    
    res.json(candles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
