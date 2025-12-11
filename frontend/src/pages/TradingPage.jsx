import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { marketAPI, tradingAPI } from '../services/api';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { TrendingUp, TrendingDown, ArrowLeft } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export const TradingPage = () => {
  const { symbol = 'BTCUSDT' } = useParams();
  const navigate = useNavigate();
  const [ticker, setTicker] = useState(null);
  const [candles, setCandles] = useState([]);
  const [orderBook, setOrderBook] = useState({ bids: [], asks: [] });
  const [trades, setTrades] = useState([]);
  const [orderType, setOrderType] = useState('LIMIT');
  const [side, setSide] = useState('BUY');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tickerRes, candlesRes, bookRes, tradesRes] = await Promise.all([
          marketAPI.getTicker(symbol),
          marketAPI.getCandles(symbol, '1h', 50),
          marketAPI.getOrderBook(symbol),
          marketAPI.getTrades(symbol)
        ]);

        setTicker(tickerRes.data);
        setCandles(candlesRes.data);
        setOrderBook(bookRes.data);
        setTrades(tradesRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, [symbol]);

  const chartData = {
    labels: candles.map(c => new Date(c.openTime).toLocaleTimeString()),
    datasets: [
      {
        label: `${symbol} Price`,
        data: candles.map(c => c.close),
        borderColor: '#0B5ED7',
        backgroundColor: 'rgba(11, 94, 215, 0.1)',
        borderWidth: 2,
        tension: 0.1
      }
    ]
  };

  const handlePlaceOrder = async () => {
    if (!quantity || (orderType === 'LIMIT' && !price)) return;
    try {
      await tradingAPI.placeOrder(symbol, orderType, side, parseFloat(quantity), orderType === 'LIMIT' ? parseFloat(price) : null);
      alert('Order placed successfully');
      setQuantity('');
      setPrice('');
    } catch (error) {
      alert(error.response?.data?.error || 'Error placing order');
    }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  const priceChange = ticker?.priceChangePercent24h || 0;
  const isPositive = priceChange >= 0;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate('/')} className="flex items-center gap-2 hover:opacity-70">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-3xl font-bold">{symbol}</h1>
          <div className={`flex items-center gap-2 text-xl font-semibold ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
            ${ticker?.currentPrice?.toFixed(2) || '0.00'}
            {isPositive ? <TrendingUp /> : <TrendingDown />}
            {Math.abs(priceChange).toFixed(2)}%
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart */}
          <div className="lg:col-span-2 bg-white dark:bg-secondary rounded-lg p-6 shadow">
            <h2 className="text-lg font-semibold mb-4">Price Chart</h2>
            {candles.length > 0 && <Line data={chartData} options={{ responsive: true, maintainAspectRatio: true }} />}
          </div>

          {/* Order Form */}
          <div className="bg-white dark:bg-secondary rounded-lg p-6 shadow">
            <h2 className="text-lg font-semibold mb-4">Place Order</h2>

            <div className="space-y-4">
              <div className="flex gap-2">
                <button
                  onClick={() => setSide('BUY')}
                  className={`flex-1 py-2 rounded font-semibold ${side === 'BUY' ? 'bg-green-500 text-white' : 'bg-gray-200'}`}
                >
                  Buy
                </button>
                <button
                  onClick={() => setSide('SELL')}
                  className={`flex-1 py-2 rounded font-semibold ${side === 'SELL' ? 'bg-red-500 text-white' : 'bg-gray-200'}`}
                >
                  Sell
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Order Type</label>
                <select
                  value={orderType}
                  onChange={(e) => setOrderType(e.target.value)}
                  className="w-full p-2 border rounded dark:bg-dark"
                >
                  <option>LIMIT</option>
                  <option>MARKET</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Quantity</label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="0.00"
                  className="w-full p-2 border rounded dark:bg-dark"
                  step="0.0001"
                />
              </div>

              {orderType === 'LIMIT' && (
                <div>
                  <label className="block text-sm font-medium mb-2">Price</label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="0.00"
                    className="w-full p-2 border rounded dark:bg-dark"
                    step="0.01"
                  />
                </div>
              )}

              <button
                onClick={handlePlaceOrder}
                className={`w-full py-3 rounded font-semibold text-white ${side === 'BUY' ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'}`}
              >
                {side} {symbol?.replace('USDT', '')}
              </button>
            </div>
          </div>
        </div>

        {/* Order Book and Trades */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* Order Book */}
          <div className="bg-white dark:bg-secondary rounded-lg p-6 shadow">
            <h2 className="text-lg font-semibold mb-4">Order Book</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-red-500 mb-2">Asks</h3>
                {orderBook.asks?.slice(0, 5).map((ask, i) => (
                  <div key={i} className="flex justify-between text-sm py-1">
                    <span>{ask[0]}</span>
                    <span>{ask[1]}</span>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="font-semibold text-green-500 mb-2">Bids</h3>
                {orderBook.bids?.slice(0, 5).map((bid, i) => (
                  <div key={i} className="flex justify-between text-sm py-1">
                    <span>{bid[0]}</span>
                    <span>{bid[1]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Trades */}
          <div className="bg-white dark:bg-secondary rounded-lg p-6 shadow">
            <h2 className="text-lg font-semibold mb-4">Recent Trades</h2>
            <div className="space-y-2">
              {trades?.slice(0, 10).map((trade, i) => (
                <div key={i} className="flex justify-between text-sm py-2 border-b">
                  <span>{trade.price}</span>
                  <span>{trade.quantity}</span>
                  <span className="text-gray-500">{new Date(trade.timestamp).toLocaleTimeString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TradingPage;
