# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
Most endpoints require JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### Register
**POST** `/auth/register`

Create a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "username": "username",
  "password": "securepassword123"
}
```

**Response (201):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "username": "username"
  }
}
```

**Error Responses:**
- `400` - User already exists or validation error
- `500` - Server error

---

### Login
**POST** `/auth/login`

Authenticate and get JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "username": "username"
  }
}
```

**Error Responses:**
- `401` - Invalid credentials
- `500` - Server error

---

## Market Data Endpoints

### Get All Tickers
**GET** `/market/tickers`

Get all available cryptocurrency tickers sorted by market cap.

**Query Parameters:**
- `limit` (optional): Number of results (default: 100)

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "symbol": "BTCUSDT",
    "name": "Bitcoin",
    "currentPrice": 45000.50,
    "priceChangePercent24h": 2.5,
    "high24h": 46000,
    "low24h": 43000,
    "volume24h": 1500000000,
    "marketCap": 900000000000
  },
  ...
]
```

---

### Get Single Ticker
**GET** `/market/ticker/:symbol`

Get detailed information for a specific ticker.

**Parameters:**
- `symbol` (required): Trading pair symbol (e.g., BTCUSDT)

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "symbol": "BTCUSDT",
  "name": "Bitcoin",
  "image": "https://...",
  "currentPrice": 45000.50,
  "priceChangePercent24h": 2.5,
  "priceChange24h": 1095.32,
  "high24h": 46000,
  "low24h": 43000,
  "volume24h": 1500000000,
  "marketCap": 900000000000,
  "circulating": 21000000,
  "totalSupply": 21000000,
  "ath": 69000,
  "atl": 100
}
```

---

### Get Order Book
**GET** `/market/orderbook/:symbol`

Get current order book (bids and asks).

**Parameters:**
- `symbol` (required): Trading pair symbol
- `depth` (optional): Number of levels (default: 20)

**Response (200):**
```json
{
  "symbol": "BTCUSDT",
  "bids": [
    ["44999.50", "0.5"],
    ["44998.00", "1.2"],
    ...
  ],
  "asks": [
    ["45001.00", "0.8"],
    ["45002.50", "1.5"],
    ...
  ]
}
```

---

### Get Candlestick Data
**GET** `/market/candles/:symbol`

Get OHLCV candlestick data for charting.

**Parameters:**
- `symbol` (required): Trading pair symbol
- `interval` (optional): Time interval - 1m, 5m, 1h, 4h, 1d (default: 1h)
- `limit` (optional): Number of candles (default: 100)

**Response (200):**
```json
[
  {
    "openTime": 1704067200000,
    "open": 44500.00,
    "high": 45200.00,
    "low": 44200.00,
    "close": 45000.00,
    "volume": "12500.50"
  },
  ...
]
```

---

### Get Recent Trades
**GET** `/market/trades/:symbol`

Get recent executed trades for a symbol.

**Parameters:**
- `symbol` (required): Trading pair symbol
- `limit` (optional): Number of trades (default: 100)

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "symbol": "BTCUSDT",
    "price": 45000.50,
    "quantity": 0.25,
    "timestamp": "2024-01-01T12:00:00Z",
    "isBuyerMaker": true
  },
  ...
]
```

---

## Trading Endpoints

### Get Trading Pairs
**GET** `/trading/pairs`

Get all available trading pairs.

**Response (200):**
```json
[
  {
    "symbol": "BTCUSDT",
    "baseCoin": "BTC",
    "quoteCoin": "USDT",
    "status": "TRADING"
  },
  {
    "symbol": "ETHUSDT",
    "baseCoin": "ETH",
    "quoteCoin": "USDT",
    "status": "TRADING"
  },
  ...
]
```

---

### Place Order
**POST** `/trading/place-order`

Create a new buy or sell order.

**Authentication:** Required

**Request Body:**
```json
{
  "symbol": "BTCUSDT",
  "type": "BUY",
  "side": "LIMIT",
  "quantity": 0.5,
  "price": 45000.00
}
```

**Parameters:**
- `symbol`: Trading pair (required)
- `type`: BUY or SELL (required)
- `side`: LIMIT or MARKET (required)
- `quantity`: Amount of base coin (required)
- `price`: Price per unit (required for LIMIT, optional for MARKET)

**Response (201):**
```json
{
  "orderId": "507f1f77bcf86cd799439011",
  "symbol": "BTCUSDT",
  "type": "BUY",
  "side": "LIMIT",
  "quantity": 0.5,
  "price": 45000.00,
  "status": "ACTIVE",
  "timestamp": "2024-01-01T12:00:00Z"
}
```

**Error Responses:**
- `400` - Invalid parameters or insufficient balance
- `401` - Unauthorized

---

### Cancel Order
**POST** `/trading/cancel-order/:orderId`

Cancel an open order.

**Authentication:** Required

**Parameters:**
- `orderId` (required): Order ID to cancel

**Response (200):**
```json
{
  "message": "Order cancelled",
  "orderId": "507f1f77bcf86cd799439011"
}
```

---

### Get Open Orders
**GET** `/trading/open-orders`

Get all open orders for the authenticated user.

**Authentication:** Required

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "symbol": "BTCUSDT",
    "type": "BUY",
    "side": "LIMIT",
    "quantity": 0.5,
    "price": 45000.00,
    "status": "ACTIVE",
    "timestamp": "2024-01-01T12:00:00Z"
  },
  ...
]
```

---

### Get Order History
**GET** `/trading/history`

Get completed or cancelled orders history.

**Authentication:** Required

**Query Parameters:**
- `symbol` (optional): Filter by trading pair
- `limit` (optional): Number of results (default: 100)
- `offset` (optional): Pagination offset (default: 0)

**Response (200):**
```json
{
  "orders": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "symbol": "BTCUSDT",
      "type": "BUY",
      "quantity": 0.5,
      "filledQuantity": 0.5,
      "price": 45000.00,
      "status": "FILLED",
      "closedAt": "2024-01-01T12:05:00Z"
    },
    ...
  ],
  "total": 25
}
```

---

### Get Trade History
**GET** `/trading/trades`

Get all trades executed by the user.

**Authentication:** Required

**Query Parameters:**
- `symbol` (optional): Filter by trading pair
- `limit` (optional): Number of results (default: 100)
- `offset` (optional): Pagination offset (default: 0)

**Response (200):**
```json
{
  "trades": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "symbol": "BTCUSDT",
      "price": 45000.50,
      "quantity": 0.5,
      "timestamp": "2024-01-01T12:00:00Z",
      "isBuyerMaker": true
    },
    ...
  ],
  "total": 42
}
```

---

## Wallet Endpoints

### Get Balances
**GET** `/wallet/balances`

Get all user balances across different cryptocurrencies.

**Authentication:** Required

**Response (200):**
```json
{
  "balances": [
    {
      "symbol": "BTC",
      "available": 0.5,
      "locked": 0.1
    },
    {
      "symbol": "ETH",
      "available": 5.25,
      "locked": 0
    },
    {
      "symbol": "USDT",
      "available": 10000,
      "locked": 2000
    },
    ...
  ]
}
```

---

### Deposit Funds
**POST** `/wallet/deposit`

Deposit funds to account (simulated).

**Authentication:** Required

**Request Body:**
```json
{
  "symbol": "USDT",
  "amount": 1000
}
```

**Response (200):**
```json
{
  "message": "Deposit successful",
  "balance": {
    "symbol": "USDT",
    "available": 11000,
    "locked": 0
  }
}
```

---

### Withdraw Funds
**POST** `/wallet/withdraw`

Withdraw funds from account (simulated).

**Authentication:** Required

**Request Body:**
```json
{
  "symbol": "USDT",
  "amount": 500,
  "address": "0x1234567890abcdef"
}
```

**Response (200):**
```json
{
  "message": "Withdrawal initiated",
  "txHash": "0x1234567890abcdef1234567890abcdef"
}
```

---

## Error Responses

All endpoints may return the following error responses:

**400 - Bad Request**
```json
{
  "error": "Invalid parameters or validation failed",
  "details": ["field error description"]
}
```

**401 - Unauthorized**
```json
{
  "error": "No token provided" | "Invalid token"
}
```

**404 - Not Found**
```json
{
  "error": "Resource not found"
}
```

**500 - Server Error**
```json
{
  "error": "Internal server error"
}
```

---

## Rate Limiting

- **Free tier**: 100 requests per 15 minutes
- **Authentication required for**: Trading, Wallet operations

---

## WebSocket Events

Connect to WebSocket at `http://localhost:5000`

### Subscribe to Ticker Updates
```javascript
socket.emit('subscribe_ticker', 'BTCUSDT');

// Receive updates
socket.on('ticker_BTCUSDT', (data) => {
  console.log(data);
});
```

### Subscribe to Trade Updates
```javascript
socket.emit('subscribe_trades', 'BTCUSDT');

// Receive updates
socket.on('trade_BTCUSDT', (data) => {
  console.log(data);
});
```

### Unsubscribe
```javascript
socket.emit('unsubscribe_ticker', 'BTCUSDT');
```

---

## Example Usage

### cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","username":"testuser","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"password123"}'

# Get tickers
curl http://localhost:5000/api/market/tickers

# Get balances (with token)
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/wallet/balances
```

### JavaScript/Axios

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Get tickers
api.get('/market/tickers').then(res => console.log(res.data));

// Place order
api.post('/trading/place-order', {
  symbol: 'BTCUSDT',
  type: 'BUY',
  side: 'LIMIT',
  quantity: 0.5,
  price: 45000
}).then(res => console.log(res.data));
```

---

## Response Codes

| Code | Status | Description |
|------|--------|-------------|
| 200 | OK | Request successful |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Invalid request parameters |
| 401 | Unauthorized | Missing or invalid authentication |
| 404 | Not Found | Resource not found |
| 500 | Server Error | Internal server error |

---

For more information, see the [README.md](README.md)
