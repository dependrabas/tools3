# Project Structure Overview

## Complete File Tree

```
binance-clone/
│
├── 📁 backend/                          # Express.js API Server
│   ├── 📁 src/
│   │   ├── index.js                     # Server entry point
│   │   ├── 📁 models/
│   │   │   ├── User.js                  # User database schema
│   │   │   ├── Order.js                 # Order database schema
│   │   │   ├── Trade.js                 # Trade database schema
│   │   │   └── Ticker.js                # Ticker/Price database schema
│   │   ├── 📁 routes/
│   │   │   ├── auth.js                  # Registration & Login
│   │   │   ├── market.js                # Market data endpoints
│   │   │   ├── trading.js               # Trading pair endpoints
│   │   │   ├── wallet.js                # Wallet & Balance endpoints
│   │   │   └── orders.js                # Order management endpoints
│   │   └── 📁 middleware/
│   │       ├── auth.js                  # JWT authentication middleware
│   │       └── errorHandler.js          # Global error handler
│   ├── package.json                     # Backend dependencies
│   ├── .env.example                     # Environment variables template
│   └── .gitignore
│
├── 📁 frontend/                         # React.js Client
│   ├── 📁 src/
│   │   ├── 📁 pages/
│   │   │   ├── Login.jsx                # Login page
│   │   │   ├── Register.jsx             # Registration page
│   │   │   ├── Dashboard.jsx            # Main dashboard
│   │   │   ├── TradingPage.jsx          # Trading interface
│   │   │   └── WalletPage.jsx           # Wallet management
│   │   ├── 📁 components/
│   │   │   └── TickerCard.jsx           # Ticker display component
│   │   ├── 📁 services/
│   │   │   ├── api.js                   # API client & endpoints
│   │   │   └── socket.js                # WebSocket client
│   │   ├── 📁 stores/
│   │   │   └── store.js                 # Zustand state management
│   │   ├── App.jsx                      # Main app component
│   │   ├── main.jsx                     # React entry point
│   │   └── index.css                    # Tailwind CSS styles
│   ├── 📁 public/
│   ├── index.html                       # HTML template
│   ├── vite.config.js                   # Vite bundler config
│   ├── tailwind.config.js               # Tailwind CSS config
│   ├── postcss.config.js                # PostCSS config
│   ├── package.json                     # Frontend dependencies
│   └── .gitignore
│
├── 📁 .qodo/                            # Code quality reports
│
├── 📄 package.json                      # Root workspace config
├── 📄 .gitignore                        # Git ignore patterns
├── 📄 docker-compose.yml                # Docker services config
│
├── 📋 README.md                         # Complete documentation
├── 📋 QUICKSTART.md                     # Quick start guide
├── 📋 API.md                            # API documentation
├── 📋 DEPLOYMENT.md                     # Deployment guide
│
├── 🔧 setup.sh                          # Linux/Mac setup script
└── 🔧 setup.bat                         # Windows setup script
```

## Key Files Explained

### Backend

#### `backend/src/index.js`
- Main Express server
- Initializes all routes
- Configures Socket.io for WebSocket
- Connects to MongoDB
- Handles error middleware

#### `backend/src/models/User.js`
```javascript
{
  email, username, password (hashed),
  firstName, lastName,
  verified, twoFactorEnabled,
  apiKeys, balances,
  createdAt, lastLogin
}
```

#### `backend/src/models/Order.js`
```javascript
{
  userId, symbol, type (BUY/SELL),
  side (LIMIT/MARKET), quantity, price,
  status, filledQuantity, filledPrice,
  totalCost, fee, timestamp
}
```

#### `backend/src/routes/auth.js`
- `/auth/register` - Create new account
- `/auth/login` - Authenticate user
- Validates input with express-validator
- Returns JWT token

#### `backend/src/routes/market.js`
- `/market/tickers` - All cryptocurrencies
- `/market/ticker/:symbol` - Individual ticker
- `/market/orderbook/:symbol` - Order book
- `/market/candles/:symbol` - Chart data
- `/market/trades/:symbol` - Recent trades

#### `backend/src/routes/orders.js`
- `/trading/place-order` - Create order
- `/trading/cancel-order/:orderId` - Cancel order
- `/trading/open-orders` - Get open orders
- `/trading/history` - Order history
- `/trading/trades` - Trade history

#### `backend/src/middleware/auth.js`
- Verifies JWT tokens
- Adds userId to request
- Returns 401 if invalid

### Frontend

#### `frontend/src/App.jsx`
- Main component with routing
- Protected routes for authenticated users
- Routes to Login, Register, Dashboard, Trading, Wallet

#### `frontend/src/pages/Dashboard.jsx`
- Portfolio overview
- Display balances
- Market overview
- Open orders
- Access to wallet and trading

#### `frontend/src/pages/TradingPage.jsx`
- Interactive trading interface
- Price charts using Chart.js
- Order placement form
- Order book display
- Recent trades list
- Limit and market order support

#### `frontend/src/pages/WalletPage.jsx`
- View all balances
- Deposit functionality
- Withdrawal functionality
- Transaction history

#### `frontend/src/services/api.js`
- Axios client configuration
- API endpoint definitions
- Request interceptor for JWT
- All API service methods

#### `frontend/src/stores/store.js`
- Zustand state management
- useAuthStore - User authentication state
- useTradingStore - Trading state
- useWalletStore - Wallet state
- localStorage persistence

## Data Flow

### User Registration
```
Register Form
    ↓
POST /api/auth/register
    ↓
Create User in MongoDB
    ↓
Return JWT Token
    ↓
Store in localStorage
    ↓
Redirect to Dashboard
```

### Place Order
```
Trading Form
    ↓
POST /api/trading/place-order (with JWT)
    ↓
Validate balance
    ↓
Lock funds
    ↓
Create Order in MongoDB
    ↓
Emit WebSocket event
    ↓
Update UI in real-time
```

### Get Market Data
```
Dashboard mounted
    ↓
GET /api/market/tickers
    ↓
Fetch from MongoDB
    ↓
Return to frontend
    ↓
Display ticker cards
    ↓
Subscribe to WebSocket
    ↓
Receive real-time updates
```

## Technology Stack Details

### Backend Stack
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime |
| Express | Web framework |
| MongoDB | Database |
| Mongoose | ODM |
| Socket.io | Real-time communication |
| JWT | Authentication |
| Bcrypt | Password hashing |
| Axios | HTTP requests |

### Frontend Stack
| Technology | Purpose |
|------------|---------|
| React 18 | UI framework |
| React Router | Navigation |
| Vite | Build tool |
| Axios | HTTP client |
| Zustand | State management |
| Tailwind CSS | Styling |
| Chart.js | Charting |
| Socket.io-client | WebSocket |

## Environment Variables

### Backend `.env`
```
MONGODB_URI=mongodb://localhost:27017/binance-clone
JWT_SECRET=your-secret-key
PORT=5000
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

### Frontend (Vite)
```
VITE_API_URL=http://localhost:5000/api
VITE_WS_URL=http://localhost:5000
```

## Dependencies Summary

### Backend
- **Core**: express, cors, dotenv, mongoose
- **Auth**: bcryptjs, jsonwebtoken
- **Validation**: express-validator
- **Real-time**: socket.io
- **Utilities**: axios, uuid, decimal.js

### Frontend
- **Core**: react, react-dom, react-router-dom
- **State**: zustand
- **HTTP**: axios
- **Real-time**: socket.io-client
- **Charting**: chart.js, react-chartjs-2
- **Styling**: tailwindcss
- **UI**: lucide-react

## Build Outputs

### Backend
- Entry: `src/index.js`
- Output: Node.js server on port 5000
- Database: MongoDB

### Frontend
- Entry: `src/main.jsx`
- Build: `npm run build`
- Output: `dist/` folder with static files
- Served on: port 3000 (dev) or static host (prod)

## Performance Metrics

### Expected Performance
- Dashboard load: < 2 seconds
- Order placement: < 1 second
- Chart rendering: < 500ms
- WebSocket latency: < 100ms

### Optimization Opportunities
- Implement Redis caching
- Add database indexing
- Compress responses
- Lazy load components
- Optimize bundle size

## Security Implementations

✅ Implemented:
- JWT authentication
- Password hashing with bcrypt
- Protected routes
- Input validation
- Error handling

⚠️ TODO for Production:
- HTTPS/SSL
- Rate limiting
- CORS configuration
- 2FA/MFA
- Audit logging
- Penetration testing

## Testing Strategy

### Backend Tests
- Unit tests for models
- Integration tests for routes
- Authentication tests
- Database transaction tests

### Frontend Tests
- Component tests
- Integration tests
- E2E tests
- Performance tests

## Maintenance Checklist

- [ ] Monitor error logs
- [ ] Database backups
- [ ] Security updates
- [ ] Performance monitoring
- [ ] User feedback
- [ ] Regular audits
- [ ] Dependency updates

---

For detailed information, refer to:
- [README.md](README.md) - Full documentation
- [API.md](API.md) - API reference
- [QUICKSTART.md](QUICKSTART.md) - Getting started
- [DEPLOYMENT.md](DEPLOYMENT.md) - Production deployment
