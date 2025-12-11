# Binance Clone - Complete Cryptocurrency Exchange Platform

A full-featured Binance clone built with React, Node.js, Express, MongoDB, and WebSocket for real-time trading.

## Features

### 🎯 Core Trading Features
- **Live Price Charts** - Real-time candlestick charts with TradingView-like interface
- **Order Management** - Place, cancel, and manage limit and market orders
- **Real-time Order Book** - Live order book with bid/ask spreads
- **Trade History** - Complete trading history and order records
- **Multiple Trading Pairs** - Support for BTC, ETH, BNB, XRP, ADA, DOGE, LTC, LINK pairs

### 💰 Wallet & Portfolio
- **Multi-asset Wallet** - Manage multiple cryptocurrency balances
- **Portfolio Dashboard** - Real-time portfolio value tracking
- **Deposit/Withdraw** - Simulate deposits and withdrawals
- **Balance Visibility Toggle** - Hide/show sensitive balance information

### 👤 User Management
- **User Authentication** - Secure JWT-based authentication
- **User Registration** - Create new trading accounts
- **Account Management** - View profile and trading activity
- **Session Management** - Automatic session handling

### 📊 Market Data
- **Ticker Updates** - Real-time cryptocurrency prices
- **Market Overview** - 24h price changes and market statistics
- **Candlestick Data** - Historical price data for technical analysis
- **Trade Volume** - Real-time trading volume tracking

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Socket.io** - Real-time WebSocket communication
- **JWT** - Authentication
- **Bcrypt** - Password hashing

### Frontend
- **React 18** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Chart.js** - Price charting
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Lucide React** - Icon library

## Project Structure

```
binance-clone/
├── backend/
│   ├── src/
│   │   ├── index.js                 # Main server file
│   │   ├── models/
│   │   │   ├── User.js              # User schema
│   │   │   ├── Order.js             # Order schema
│   │   │   ├── Trade.js             # Trade schema
│   │   │   └── Ticker.js            # Ticker schema
│   │   ├── routes/
│   │   │   ├── auth.js              # Authentication routes
│   │   │   ├── market.js            # Market data routes
│   │   │   ├── trading.js           # Trading routes
│   │   │   ├── wallet.js            # Wallet routes
│   │   │   └── orders.js            # Order management routes
│   │   └── middleware/
│   │       ├── auth.js              # JWT verification
│   │       └── errorHandler.js      # Error handling
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx            # Login page
│   │   │   ├── Register.jsx         # Registration page
│   │   │   ├── Dashboard.jsx        # Main dashboard
│   │   │   ├── TradingPage.jsx      # Trading interface
│   │   │   └── WalletPage.jsx       # Wallet management
│   │   ├── components/
│   │   │   └── TickerCard.jsx       # Ticker card component
│   │   ├── services/
│   │   │   ├── api.js               # API client
│   │   │   └── socket.js            # WebSocket client
│   │   ├── stores/
│   │   │   └── store.js             # Zustand stores
│   │   ├── App.jsx                  # Main app component
│   │   ├── main.jsx                 # Entry point
│   │   └── index.css                # Tailwind styles
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── package.json                     # Root workspace config
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or cloud)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and set:
   - `MONGODB_URI` - Your MongoDB connection string
   - `JWT_SECRET` - Your JWT secret key
   - `PORT` - Server port (default: 5000)

4. **Start the backend server:**
   ```bash
   npm run dev
   ```
   The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:3000`

### Using Workspace Setup (from root)

```bash
# Install all dependencies
npm install

# Start both frontend and backend
npm run dev

# Build both projects
npm run build
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Market Data
- `GET /api/market/tickers` - Get all tickers
- `GET /api/market/ticker/:symbol` - Get specific ticker
- `GET /api/market/trades/:symbol` - Get trades for symbol
- `GET /api/market/orderbook/:symbol` - Get order book
- `GET /api/market/candles/:symbol` - Get candlestick data

### Trading
- `GET /api/trading/pairs` - Get trading pairs
- `POST /api/trading/place-order` - Place order
- `POST /api/trading/cancel-order/:orderId` - Cancel order
- `GET /api/trading/open-orders` - Get open orders
- `GET /api/trading/history` - Get order history
- `GET /api/trading/trades` - Get trade history

### Wallet
- `GET /api/wallet/balances` - Get user balances
- `POST /api/wallet/deposit` - Deposit funds
- `POST /api/wallet/withdraw` - Withdraw funds

## Usage Guide

### 1. Register & Login
- Visit `http://localhost:3000/register` to create account
- Login with your credentials

### 2. Trading
- Navigate to the dashboard to view market overview
- Click on any trading pair to open trading interface
- Place limit or market orders
- View real-time price charts and order book

### 3. Wallet Management
- Go to Wallet section to view all balances
- Deposit funds to your account
- Withdraw to external addresses

### 4. Portfolio Tracking
- Monitor real-time portfolio value on dashboard
- View open orders and trading history
- Track 24h price changes

## WebSocket Events

The application uses Socket.io for real-time updates:

### Subscribe to Data
```javascript
socket.emit('subscribe_ticker', 'BTCUSDT');
socket.emit('subscribe_trades', 'BTCUSDT');
```

### Receive Updates
```javascript
socket.on('ticker_BTCUSDT', (data) => { /* ... */ });
socket.on('trade_BTCUSDT', (data) => { /* ... */ });
```

## Database Models

### User
- Email, username, password
- Balances for multiple cryptocurrencies
- API keys for advanced users
- KYC/verification status

### Order
- User reference
- Symbol, type (BUY/SELL), side (LIMIT/MARKET)
- Quantity, price
- Status tracking
- Timestamps

### Trade
- Buy/sell user references
- Symbol, price, quantity
- Execution timestamp
- Maker/taker information

### Ticker
- Symbol, current price
- 24h statistics
- Market cap, volume
- Price history

## Environment Variables

```
MONGODB_URI=mongodb://localhost:27017/binance-clone
JWT_SECRET=your-secret-key-change-in-production
PORT=5000
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

## Features Implementation Guide

### Adding New Trading Pairs
Edit `backend/src/routes/trading.js` and add to pairs array.

### Customizing UI
- Modify Tailwind config in `frontend/tailwind.config.js`
- Update component styles in respective JSX files
- Add new components in `frontend/src/components/`

### Adding Real API Integration
Replace mock data in routes with real API calls:
- Use CoinGecko API for price data
- Integrate with exchange APIs for real trading
- Connect to blockchain for actual transactions

## Running Tests

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## Production Deployment

### Backend
```bash
cd backend
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm run build
# Serve the dist folder with a static server
```

## Security Considerations

⚠️ **IMPORTANT**: This is a demo application. For production:

1. **API Security**
   - Implement rate limiting
   - Add request validation
   - Use HTTPS only
   - Implement CORS properly

2. **Authentication**
   - Use secure JWT tokens
   - Implement refresh tokens
   - Add 2FA support
   - Implement password reset

3. **Data Protection**
   - Encrypt sensitive data
   - Use secure password hashing
   - Implement audit logs
   - Regular security audits

4. **Real Trading**
   - Implement proper order matching engine
   - Add transaction fees
   - Implement market depth
   - Add risk management

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
Solution: Start MongoDB or update `MONGODB_URI` in `.env`

### CORS Error
Update `FRONTEND_URL` in backend `.env` or check proxy in `vite.config.js`

### WebSocket Connection Failed
Ensure backend is running and `socket.io` is properly configured

## Future Enhancements

- [ ] Real-time price feeds from CoinGecko/Binance API
- [ ] Advanced charting with TradingView
- [ ] User KYC verification
- [ ] Two-factor authentication (2FA)
- [ ] Mobile app version
- [ ] Advanced order types (Stop-Loss, Take-Profit)
- [ ] Margin trading
- [ ] Futures trading
- [ ] Staking features
- [ ] Community features (forums, signals)

## Contributing

Feel free to fork and submit pull requests for improvements.

## License

MIT License - Feel free to use this project for learning and development.

## Support

For issues or questions, please open an issue in the repository.

---

**Disclaimer**: This is a demo application for educational purposes. It simulates trading with fake data. Do not use for real transactions or actual trading without proper security implementation and regulatory compliance.
# tools3
