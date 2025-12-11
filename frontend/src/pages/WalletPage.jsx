import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { walletAPI } from '../services/api';
import { useAuthStore } from '../stores/store';
import { ArrowLeft, Send, Download } from 'lucide-react';

export const WalletPage = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [balances, setBalances] = useState([]);
  const [depositModal, setDepositModal] = useState(false);
  const [withdrawModal, setWithdrawModal] = useState(false);
  const [selectedSymbol, setSelectedSymbol] = useState('USDT');
  const [amount, setAmount] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchBalances();
  }, []);

  const fetchBalances = async () => {
    try {
      const res = await walletAPI.getBalances();
      setBalances(res.data.balances || []);
    } catch (error) {
      console.error('Error fetching balances:', error);
    }
  };

  const handleDeposit = async () => {
    if (!amount || parseFloat(amount) <= 0) return;
    setLoading(true);
    try {
      await walletAPI.deposit(selectedSymbol, parseFloat(amount));
      alert('Deposit successful!');
      setDepositModal(false);
      setAmount('');
      fetchBalances();
    } catch (error) {
      alert(error.response?.data?.error || 'Deposit failed');
    } finally {
      setLoading(false);
    }
  };

  const handleWithdraw = async () => {
    if (!amount || !address || parseFloat(amount) <= 0) return;
    setLoading(true);
    try {
      const res = await walletAPI.withdraw(selectedSymbol, parseFloat(amount), address);
      alert(`Withdrawal initiated! TX: ${res.data.txHash}`);
      setWithdrawModal(false);
      setAmount('');
      setAddress('');
      fetchBalances();
    } catch (error) {
      alert(error.response?.data?.error || 'Withdrawal failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate('/')} className="hover:opacity-70">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-3xl font-bold">Wallet</h1>
        </div>

        {/* Balances */}
        <div className="bg-white dark:bg-secondary rounded-lg p-6 shadow mb-6">
          <h2 className="text-xl font-semibold mb-4">Your Assets</h2>
          <div className="space-y-3">
            {balances.map(balance => (
              <div key={balance.symbol} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-dark rounded-lg">
                <div>
                  <p className="font-semibold text-lg">{balance.symbol}</p>
                  <p className="text-gray-600 text-sm">Available: {balance.available.toFixed(8)}</p>
                  {balance.locked > 0 && <p className="text-orange-500 text-sm">Locked: {balance.locked.toFixed(8)}</p>}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setSelectedSymbol(balance.symbol);
                      setDepositModal(true);
                    }}
                    className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
                  >
                    <Download size={16} />
                    Deposit
                  </button>
                  <button
                    onClick={() => {
                      setSelectedSymbol(balance.symbol);
                      setWithdrawModal(true);
                    }}
                    className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                  >
                    <Send size={16} />
                    Withdraw
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Deposit Modal */}
        {depositModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-secondary rounded-lg p-6 w-full max-w-md">
              <h2 className="text-2xl font-bold mb-4">Deposit {selectedSymbol}</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Amount</label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full p-2 border rounded dark:bg-dark"
                    step="0.01"
                  />
                </div>

                <p className="text-sm text-gray-600 bg-blue-50 dark:bg-dark p-3 rounded">
                  💡 In a real application, you would see a deposit address here.
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={() => setDepositModal(false)}
                    className="flex-1 py-2 border rounded hover:bg-gray-100 dark:hover:bg-dark"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDeposit}
                    disabled={loading}
                    className="flex-1 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
                  >
                    {loading ? 'Processing...' : 'Deposit'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Withdraw Modal */}
        {withdrawModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-secondary rounded-lg p-6 w-full max-w-md">
              <h2 className="text-2xl font-bold mb-4">Withdraw {selectedSymbol}</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Amount</label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full p-2 border rounded dark:bg-dark"
                    step="0.01"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Withdrawal Address</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Wallet address"
                    className="w-full p-2 border rounded dark:bg-dark"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setWithdrawModal(false)}
                    className="flex-1 py-2 border rounded hover:bg-gray-100 dark:hover:bg-dark"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleWithdraw}
                    disabled={loading}
                    className="flex-1 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
                  >
                    {loading ? 'Processing...' : 'Withdraw'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WalletPage;
