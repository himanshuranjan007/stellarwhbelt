import React, { useState, useEffect } from 'react';
import { useWallet } from '../context/WalletContext';
import { getTransactionHistory, formatAmount, shortenAddress } from '../utils/stellar';
import type { Transaction } from '../utils/stellar';

const TransactionHistory: React.FC = () => {
  const { publicKey, isConnected } = useWallet();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isConnected && publicKey) {
      fetchTransactions();
    } else {
      setTransactions([]);
    }
  }, [isConnected, publicKey]);

  const fetchTransactions = async () => {
    if (!publicKey) return;
    
    setLoading(true);
    try {
      const txs = await getTransactionHistory(publicKey);
      setTransactions(txs);
    } catch (err) {
      console.error('Error fetching transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getTransactionType = (tx: Transaction) => {
    if (!publicKey) return 'Unknown';
    
    if (tx.type === 'create_account') {
      return tx.to === publicKey ? 'Received' : 'Sent';
    }
    
    if (tx.type === 'payment') {
      return tx.to === publicKey ? 'Received' : 'Sent';
    }
    
    return tx.type;
  };

  if (!isConnected) {
    return null;
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Transaction History</h2>
        <button
          onClick={fetchTransactions}
          disabled={loading}
          className="text-stellar-blue hover:text-stellar-purple transition-colors"
          title="Refresh transactions"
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

      {loading && transactions.length === 0 ? (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-stellar-purple mx-auto"></div>
          <p className="text-gray-400 mt-4">Loading transactions...</p>
        </div>
      ) : transactions.length === 0 ? (
        <div className="text-center py-8 text-gray-400">
          <svg
            className="w-16 h-16 mx-auto mb-4 opacity-50"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <p>No transactions found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {transactions.map((tx) => {
            const type = getTransactionType(tx);
            const isReceived = type === 'Received';
            
            return (
              <div
                key={tx.id}
                className="bg-gray-700/50 rounded-lg p-4 hover:bg-gray-700 transition-colors border border-gray-600"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isReceived ? 'bg-green-600/20' : 'bg-blue-600/20'
                      }`}
                    >
                      {isReceived ? (
                        <svg
                          className="w-5 h-5 text-green-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 16l-4-4m0 0l4-4m-4 4h18"
                          />
                        </svg>
                      ) : (
                        <svg
                          className="w-5 h-5 text-blue-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                          />
                        </svg>
                      )}
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-semibold ${
                            isReceived ? 'text-green-400' : 'text-blue-400'
                          }`}
                        >
                          {type}
                        </span>
                        {tx.successful ? (
                          <span className="text-xs bg-green-600/20 text-green-400 px-2 py-1 rounded">
                            Success
                          </span>
                        ) : (
                          <span className="text-xs bg-red-600/20 text-red-400 px-2 py-1 rounded">
                            Failed
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-400 mt-1">
                        {formatDate(tx.created_at)}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {isReceived ? 'From: ' : 'To: '}
                        <code className="text-gray-400">
                          {shortenAddress(
                            isReceived ? (tx.from || 'Unknown') : (tx.to || 'Unknown'),
                            4
                          )}
                        </code>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    {tx.amount && (
                      <div
                        className={`font-bold text-lg ${
                          isReceived ? 'text-green-400' : 'text-blue-400'
                        }`}
                      >
                        {isReceived ? '+' : '-'}
                        {formatAmount(tx.amount)} XLM
                      </div>
                    )}
                    <a
                      href={`https://stellar.expert/explorer/testnet/tx/${tx.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-stellar-blue hover:underline"
                    >
                      View Details →
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TransactionHistory;
