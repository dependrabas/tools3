# Quick Start Guide

## 🚀 Running the Binance Clone

### Option 1: Quick Start (Recommended)

#### 1. Install Dependencies
```bash
# From root directory
npm install

# Install in both frontend and backend
cd frontend && npm install && cd ..
cd backend && npm install && cd ..
```

#### 2. Start MongoDB
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas (cloud) - update .env with connection string
```

#### 3. Configure Environment
```bash
# Copy and edit environment file
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and other configs
```

#### 4. Start Backend & Frontend

**Option A: In separate terminals**

Terminal 1:
```bash
cd backend
npm run dev
# Server running on http://localhost:5000
```

Terminal 2:
```bash
cd frontend
npm run dev
# App running on http://localhost:3000
```

**Option B: From root (if you have concurrently installed)**
```bash
npm run dev
```

### 5. Access the Application
- Open browser and go to `http://localhost:3000`
- Register a new account
- Start trading!

## 📋 Default Test Account

After registration, you get:
- **Initial Balance**: 10,000 USDT
- **Sample Assets**: BTC, ETH, BNB
- **Test Trading Pairs**: BTCUSDT, ETHUSDT, BNBUSDT, and more

## 🎮 Feature Walkthrough

### Dashboard
- View portfolio value
- See open orders
- Browse market overview
- Quick balance check

### Trading
- Select a trading pair (e.g., BTCUSDT)
- View price chart
- Check order book (bid/ask)
- Place limit or market orders
- Monitor recent trades

### Wallet
- View all your balances
- Deposit funds (simulated)
- Withdraw to addresses (simulated)
- Track transaction history

## 🐛 Debugging Tips

### Check Backend Logs
The backend will show:
- MongoDB connection status
- New client connections
- Order placements
- API requests

### Check Frontend Console
Open browser DevTools (F12) to see:
- API responses
- WebSocket events
- Component errors

### Common Issues

**Backend won't start**
```bash
# Check if port 5000 is in use
lsof -i :5000
# Kill process if needed
kill -9 <PID>
```

**Frontend can't connect to API**
- Check if backend is running on port 5000
- Check proxy settings in `vite.config.js`
- Check CORS settings in backend

**MongoDB connection failed**
- Ensure MongoDB is running
- Check connection string in .env
- Test with MongoDB Compass

## 📱 API Testing

Test endpoints with curl or Postman:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","username":"testuser","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password123"}'

# Get Tickers
curl http://localhost:5000/api/market/tickers
```

## 🎨 Customization

### Change Primary Color
Edit `frontend/tailwind.config.js`:
```javascript
colors: {
  primary: '#YOUR_COLOR', // Change from #0B5ED7
}
```

### Add More Trading Pairs
Edit `backend/src/routes/trading.js`:
```javascript
const pairs = [
  // Add more pairs here
  { symbol: 'DOGEUSDT', baseCoin: 'DOGE', quoteCoin: 'USDT', status: 'TRADING' }
];
```

### Modify Price Range
Edit price generation in `backend/src/routes/market.js`

## 📦 Building for Production

### Backend
```bash
cd backend
# Create .env with production values
npm start
```

### Frontend
```bash
cd frontend
npm run build
# dist folder contains production build
# Serve with: npm run preview
```

## 🔐 Security Notes

- This is a DEMO application with simulated trading
- Passwords are hashed but use bcrypt properly
- No real funds involved
- For production, implement:
  - Real order matching engine
  - Actual blockchain integration
  - Proper KYC/AML
  - Security audits

## 📞 Need Help?

Check the main `README.md` for:
- Complete API documentation
- Database schema details
- Architecture overview
- Future enhancement ideas

## ✨ Tips for Best Experience

1. **Use Chrome/Firefox** - Best compatibility
2. **Keep backend running** - Required for all features
3. **Check browser console** - For any errors
4. **Test with small amounts** - Before scaling
5. **Monitor performance** - Use browser DevTools

---

Ready to trade? Register and start! 🚀
