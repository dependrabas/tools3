import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// Get user balances
router.get('/balances', async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ balances: user.balances || [] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Deposit (simulated)
router.post('/deposit', async (req, res) => {
  try {
    const { symbol, amount } = req.body;

    if (!symbol || !amount || amount <= 0) {
      return res.status(400).json({ error: 'Invalid deposit parameters' });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    let balance = user.balances.find(b => b.symbol === symbol);
    if (!balance) {
      balance = { symbol, available: 0, locked: 0 };
      user.balances.push(balance);
    }

    balance.available += parseFloat(amount);
    await user.save();

    res.json({
      message: 'Deposit successful',
      balance: {
        symbol,
        available: balance.available,
        locked: balance.locked
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Withdraw (simulated)
router.post('/withdraw', async (req, res) => {
  try {
    const { symbol, amount, address } = req.body;

    if (!symbol || !amount || amount <= 0 || !address) {
      return res.status(400).json({ error: 'Invalid withdrawal parameters' });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const balance = user.balances.find(b => b.symbol === symbol);
    if (!balance || balance.available < amount) {
      return res.status(400).json({ error: 'Insufficient balance' });
    }

    balance.available -= parseFloat(amount);
    await user.save();

    res.json({
      message: 'Withdrawal initiated',
      txHash: 'tx_' + Math.random().toString(36).substr(2, 9).toUpperCase()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
