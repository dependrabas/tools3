import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, Shield, Zap, Globe, Users, BarChart3, ArrowRight, Coins } from 'lucide-react';

export const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black bg-opacity-50 backdrop-blur-md z-50 border-b border-purple-500 border-opacity-20">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Coins size={32} className="text-purple-500" />
            <span className="text-2xl font-bold">CryptoVault</span>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/login')}
              className="px-6 py-2 text-white hover:text-purple-400 transition"
            >
              Login
            </button>
            <button
              onClick={() => navigate('/register')}
              className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition"
            >
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                Trade Web3 Assets
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Experience the future of decentralized trading. Buy, sell, and manage your crypto portfolio with advanced tools and real-time market data.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => navigate('/register')}
                  className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition flex items-center gap-2"
                >
                  Get Started <ArrowRight size={20} />
                </button>
                <button className="px-8 py-4 border-2 border-purple-500 rounded-lg font-bold text-lg hover:bg-purple-500 hover:bg-opacity-10 transition">
                  Learn More
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur-3xl opacity-20"></div>
              <div className="relative bg-gradient-to-br from-purple-900 to-slate-900 p-8 rounded-3xl border border-purple-500 border-opacity-50">
                <BarChart3 size={200} className="text-purple-400 opacity-20 absolute top-0 right-0" />
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-6">Market Stats</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-black bg-opacity-50 rounded-lg">
                      <span className="text-gray-300">BTC/USDT</span>
                      <span className="text-2xl font-bold text-green-400">$45,230</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-black bg-opacity-50 rounded-lg">
                      <span className="text-gray-300">ETH/USDT</span>
                      <span className="text-2xl font-bold text-green-400">$2,340</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-black bg-opacity-50 rounded-lg">
                      <span className="text-gray-300">Portfolio</span>
                      <span className="text-2xl font-bold text-purple-400">$125,890</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 border-t border-purple-500 border-opacity-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16">Powerful Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group p-8 bg-gradient-to-br from-purple-900 to-slate-900 rounded-2xl border border-purple-500 border-opacity-30 hover:border-opacity-100 transition">
              <TrendingUp size={48} className="text-purple-400 mb-4 group-hover:scale-110 transition" />
              <h3 className="text-2xl font-bold mb-3">Real-Time Charts</h3>
              <p className="text-gray-400">
                Advanced candlestick charts with multiple timeframes for technical analysis and trading decisions.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group p-8 bg-gradient-to-br from-purple-900 to-slate-900 rounded-2xl border border-purple-500 border-opacity-30 hover:border-opacity-100 transition">
              <Zap size={48} className="text-pink-400 mb-4 group-hover:scale-110 transition" />
              <h3 className="text-2xl font-bold mb-3">Lightning Fast</h3>
              <p className="text-gray-400">
                Millisecond execution with real-time WebSocket updates for instant market information.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group p-8 bg-gradient-to-br from-purple-900 to-slate-900 rounded-2xl border border-purple-500 border-opacity-30 hover:border-opacity-100 transition">
              <Shield size={48} className="text-green-400 mb-4 group-hover:scale-110 transition" />
              <h3 className="text-2xl font-bold mb-3">Secure Trading</h3>
              <p className="text-gray-400">
                Enterprise-grade security with JWT authentication and encrypted data transmission.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="group p-8 bg-gradient-to-br from-purple-900 to-slate-900 rounded-2xl border border-purple-500 border-opacity-30 hover:border-opacity-100 transition">
              <Coins size={48} className="text-yellow-400 mb-4 group-hover:scale-110 transition" />
              <h3 className="text-2xl font-bold mb-3">Multi-Asset</h3>
              <p className="text-gray-400">
                Trade across 100+ cryptocurrencies including BTC, ETH, BNB, XRP, and more.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="group p-8 bg-gradient-to-br from-purple-900 to-slate-900 rounded-2xl border border-purple-500 border-opacity-30 hover:border-opacity-100 transition">
              <Globe size={48} className="text-blue-400 mb-4 group-hover:scale-110 transition" />
              <h3 className="text-2xl font-bold mb-3">Global Access</h3>
              <p className="text-gray-400">
                Trade 24/7 from anywhere in the world with our decentralized platform.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="group p-8 bg-gradient-to-br from-purple-900 to-slate-900 rounded-2xl border border-purple-500 border-opacity-30 hover:border-opacity-100 transition">
              <Users size={48} className="text-indigo-400 mb-4 group-hover:scale-110 transition" />
              <h3 className="text-2xl font-bold mb-3">Community</h3>
              <p className="text-gray-400">
                Join thousands of traders sharing strategies, analysis, and market insights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-purple-400 mb-2">$500M+</div>
              <p className="text-gray-400">Daily Trading Volume</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-pink-400 mb-2">150K+</div>
              <p className="text-gray-400">Active Traders</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-green-400 mb-2">100+</div>
              <p className="text-gray-400">Trading Pairs</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-400 mb-2">99.99%</div>
              <p className="text-gray-400">Uptime Guarantee</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 border-t border-purple-500 border-opacity-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-bold mb-3">Create Account</h3>
              <p className="text-gray-400">Sign up and verify your identity in minutes.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-bold mb-3">Deposit Funds</h3>
              <p className="text-gray-400">Add crypto or fiat to your wallet securely.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-bold mb-3">Start Trading</h3>
              <p className="text-gray-400">Execute trades with advanced tools and charts.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                4
              </div>
              <h3 className="text-xl font-bold mb-3">Grow Your Portfolio</h3>
              <p className="text-gray-400">Manage and grow your crypto investments.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-16 rounded-3xl text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Start Trading?</h2>
            <p className="text-xl text-purple-100 mb-8">
              Join thousands of crypto traders on CryptoVault. Sign up today and get $100 welcome bonus.
            </p>
            <button
              onClick={() => navigate('/register')}
              className="px-10 py-4 bg-white text-purple-600 font-bold text-lg rounded-lg hover:shadow-2xl transition"
            >
              Create Free Account
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-purple-500 border-opacity-20 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Coins size={24} className="text-purple-400" />
                CryptoVault
              </h3>
              <p className="text-gray-400">The future of decentralized crypto trading.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-purple-400 transition">Trading</a></li>
                <li><a href="#" className="hover:text-purple-400 transition">Markets</a></li>
                <li><a href="#" className="hover:text-purple-400 transition">Wallet</a></li>
                <li><a href="#" className="hover:text-purple-400 transition">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-purple-400 transition">About</a></li>
                <li><a href="#" className="hover:text-purple-400 transition">Blog</a></li>
                <li><a href="#" className="hover:text-purple-400 transition">Careers</a></li>
                <li><a href="#" className="hover:text-purple-400 transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-purple-400 transition">Privacy</a></li>
                <li><a href="#" className="hover:text-purple-400 transition">Terms</a></li>
                <li><a href="#" className="hover:text-purple-400 transition">Security</a></li>
                <li><a href="#" className="hover:text-purple-400 transition">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-purple-500 border-opacity-20 pt-8 text-center text-gray-400">
            <p>&copy; 2024 CryptoVault. All rights reserved. | Web3-Powered Trading Platform</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
