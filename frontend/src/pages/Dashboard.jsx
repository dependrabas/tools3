import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { marketAPI, walletAPI, tradingAPI } from '../services/api';
import { useAuthStore } from '../stores/store';
import { TickerCard } from '../components/TickerCard';
import { Wallet, LogOut, Eye, EyeOff, TrendingUp, Shield, Zap, Globe } from 'lucide-react';

export const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [tickers, setTickers] = useState([]);
  const [balances, setBalances] = useState([]);
  const [openOrders, setOpenOrders] = useState([]);
  const [showBalances, setShowBalances] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const [tickersRes, balancesRes, ordersRes] = await Promise.all([
          marketAPI.getTickers(),
          walletAPI.getBalances().catch(() => ({ data: { balances: [] } })),
          tradingAPI.getOpenOrders().catch(() => ({ data: [] }))
        ]);

        setTickers(tickersRes.data);
        setBalances(balancesRes.data.balances || []);
        setOpenOrders(ordersRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, [user, navigate]);

  const totalValue = balances.reduce((sum, b) => sum + (b.available + b.locked) * 1, 0);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-dark dark:to-secondary">
      {/* Navigation Header */}
      <div className="bg-white dark:bg-secondary shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full"></div>
            <h1 className="text-2xl font-bold">Binance Clone</h1>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#" className="text-gray-600 hover:text-primary transition">Buy Crypto</a>
            <a href="#" className="text-gray-600 hover:text-primary transition">Markets</a>
            <a href="#" className="text-gray-600 hover:text-primary transition">Trading</a>
            <a href="#" className="text-gray-600 hover:text-primary transition">Learn</a>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/wallet')}
              className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              <Wallet size={20} />
              Wallet
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
            >
              <LogOut size={20} />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Hero Section with Portfolio */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Portfolio Card */}
          <div className="lg:col-span-2 bg-gradient-to-br from-primary via-blue-500 to-blue-700 text-white p-8 rounded-xl shadow-xl">
            <p className="text-blue-100 text-sm mb-2">TOTAL PORTFOLIO VALUE</p>
            <h2 className="text-5xl font-bold mb-6">${totalValue.toFixed(2)}</h2>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-blue-100 text-sm mb-1">Available Balance</p>
                <p className="text-2xl font-semibold">
                  ${balances.reduce((sum, b) => sum + b.available, 0).toFixed(2)}
                </p>
              </div>
              <button
                onClick={() => setShowBalances(!showBalances)}
                className="p-3 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition"
              >
                {showBalances ? <Eye size={24} /> : <EyeOff size={24} />}
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="space-y-4">
            <div className="bg-white dark:bg-secondary p-6 rounded-xl shadow hover:shadow-lg transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">24h Change</p>
                  <p className="text-2xl font-bold text-green-500">+12.5%</p>
                </div>
                <TrendingUp className="text-green-500" size={32} />
              </div>
            </div>
            <div className="bg-white dark:bg-secondary p-6 rounded-xl shadow hover:shadow-lg transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Open Orders</p>
                  <p className="text-2xl font-bold">{openOrders.length}</p>
                </div>
                <Zap className="text-primary" size={32} />
              </div>
            </div>
          </div>
        </div>

        {/* Balances Section */}
        <div className="bg-white dark:bg-secondary p-8 rounded-xl shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Your Assets</h2>
            <span className="text-gray-600 dark:text-gray-400 text-sm">Total: {balances.length} assets</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {balances.map(balance => (
              <div key={balance.symbol} className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-dark dark:to-secondary p-6 rounded-lg hover:shadow-md transition border border-gray-200 dark:border-gray-700">
                <div className="flex justify-between items-start mb-2">
                  <p className="font-bold text-lg">{balance.symbol}</p>
                  <span className="text-xs bg-primary text-white px-2 py-1 rounded">Main</span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">Balance</p>
                <p className="text-2xl font-bold mb-2">
                  {showBalances ? balance.available.toFixed(8) : '••••••••'}
                </p>
                {balance.locked > 0 && (
                  <p className="text-xs text-orange-500">🔒 Locked: {balance.locked.toFixed(8)}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Open Orders */}
        {openOrders.length > 0 && (
          <div className="bg-white dark:bg-secondary p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold mb-6">Open Orders</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-dark">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold">Symbol</th>
                    <th className="text-left py-3 px-4 font-semibold">Side</th>
                    <th className="text-left py-3 px-4 font-semibold">Quantity</th>
                    <th className="text-left py-3 px-4 font-semibold">Price</th>
                    <th className="text-left py-3 px-4 font-semibold">Status</th>
                    <th className="text-left py-3 px-4 font-semibold">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {openOrders.map(order => (
                    <tr key={order._id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-dark transition">
                      <td className="py-4 px-4 font-semibold">{order.symbol}</td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${order.type === 'BUY' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          {order.type}
                        </span>
                      </td>
                      <td className="py-4 px-4">{order.quantity}</td>
                      <td className="py-4 px-4">${order.price?.toFixed(2) || 'Market'}</td>
                      <td className="py-4 px-4">
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-gray-600 dark:text-gray-400 text-sm">
                        {new Date(order.timestamp).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Market Overview */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Market Overview</h2>
            <a href="#" className="text-primary hover:underline text-sm font-semibold">View All →</a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {tickers?.slice(0, 8).map(ticker => (
              <div
                key={ticker.symbol}
                onClick={() => navigate(`/trading/${ticker.symbol}`)}
                className="cursor-pointer hover:scale-105 transition-transform"
              >
                <TickerCard ticker={ticker} />
              </div>
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-gradient-to-r from-primary to-blue-600 text-white p-8 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold mb-8">Why Choose Binance Clone?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-4">
              <Shield size={32} className="flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-2">Secure & Safe</h3>
                <p className="text-blue-100 text-sm">Industry-leading security features</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Zap size={32} className="flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-2">Fast Trading</h3>
                <p className="text-blue-100 text-sm">Execute trades in milliseconds</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Globe size={32} className="flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-2">Global Access</h3>
                <p className="text-blue-100 text-sm">Trade from anywhere in the world</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <TrendingUp size={32} className="flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-2">Real-time Charts</h3>
                <p className="text-blue-100 text-sm">Professional trading charts</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="bg-white dark:bg-secondary p-8 rounded-xl shadow-lg text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Start Trading?</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Join thousands of traders on the world's largest crypto exchange</p>
          <button
            onClick={() => navigate('/trading/BTCUSDT')}
            className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-blue-600 transition font-semibold"
          >
            Start Trading Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
