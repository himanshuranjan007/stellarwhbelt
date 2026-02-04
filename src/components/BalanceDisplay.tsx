import React, { useState, useEffect } from 'react';
import { useWallet } from '../context/WalletContext';
import { getAccountBalance, formatAmount } from '../utils/stellar';

const BalanceDisplay: React.FC = () => {
  const { publicKey, isConnected } = useWallet();
  const [balance, setBalance] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isConnected && publicKey) {
      fetchBalance();
    } else {
      setBalance(null);
      setError(null);
    }
  }, [isConnected, publicKey]);

  const fetchBalance = async () => {
    if (!publicKey) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const bal = await getAccountBalance(publicKey);
      setBalance(bal);
    } catch (err: any) {
      console.error('Error fetching balance:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isConnected) {
    return null;
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">Account Balance</h2>
        <button
          onClick={fetchBalance}
          disabled={loading}
          className="text-stellar-blue hover:text-stellar-purple transition-colors"
          title="Refresh balance"
        >
          <svg
            className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
        </button>
      </div>

      {loading && !balance && (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-stellar-purple mx-auto"></div>
          <p className="text-gray-400 mt-4">Loading balance...</p>
        </div>
      )}

      {error && (
        <div className="bg-yellow-900/30 border border-yellow-700 rounded-lg p-4">
          <p className="text-yellow-200 text-sm">{error}</p>
          <a
            href="https://laboratory.stellar.org/#account-creator?network=test"
            target="_blank"
            rel="noopener noreferrer"
            className="text-stellar-blue hover:underline text-sm mt-2 inline-block"
          >
            Fund your account on Stellar Laboratory →
          </a>
        </div>
      )}

      {balance !== null && !error && (
        <div className="text-center py-6">
          <div className="text-5xl font-bold bg-gradient-to-r from-stellar-purple to-stellar-blue bg-clip-text text-transparent">
            {formatAmount(balance)}
          </div>
          <div className="text-gray-400 text-lg mt-2">XLM</div>
          <div className="text-gray-500 text-xs mt-4">
            Updated: {new Date().toLocaleTimeString()}
          </div>
        </div>
      )}
    </div>
  );
};

export default BalanceDisplay;
