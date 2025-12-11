import express from 'express';

const router = express.Router();

// Get trading pairs
router.get('/pairs', async (req, res) => {
  try {
    const pairs = [
      { symbol: 'BTCUSDT', baseCoin: 'BTC', quoteCoin: 'USDT', status: 'TRADING' },
      { symbol: 'ETHUSDT', baseCoin: 'ETH', quoteCoin: 'USDT', status: 'TRADING' },
      { symbol: 'BNBUSDT', baseCoin: 'BNB', quoteCoin: 'USDT', status: 'TRADING' },
      { symbol: 'XRPUSDT', baseCoin: 'XRP', quoteCoin: 'USDT', status: 'TRADING' },
      { symbol: 'ADAUSDT', baseCoin: 'ADA', quoteCoin: 'USDT', status: 'TRADING' },
      { symbol: 'DOGEUSDT', baseCoin: 'DOGE', quoteCoin: 'USDT', status: 'TRADING' },
      { symbol: 'LTCUSDT', baseCoin: 'LTC', quoteCoin: 'USDT', status: 'TRADING' },
      { symbol: 'LINKUSDT', baseCoin: 'LINK', quoteCoin: 'USDT', status: 'TRADING' }
    ];
    res.json(pairs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
