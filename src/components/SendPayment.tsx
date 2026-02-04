import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { sendPayment, isValidPublicKey } from '../utils/stellar';

interface TransactionResult {
  success: boolean;
  hash?: string;
  error?: string;
}

const SendPayment: React.FC = () => {
  const { publicKey, isConnected } = useWallet();
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [memo, setMemo] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TransactionResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!publicKey) {
      setResult({ success: false, error: 'Wallet not connected' });
      return;
    }

    // Validation
    if (!isValidPublicKey(recipient)) {
      setResult({ success: false, error: 'Invalid recipient address' });
      return;
    }

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      setResult({ success: false, error: 'Invalid amount' });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const tx = await sendPayment(publicKey, recipient, amount, memo || undefined);
      setResult({
        success: true,
        hash: tx.hash,
      });
      
      // Clear form on success
      setRecipient('');
      setAmount('');
      setMemo('');
    } catch (err: any) {
      console.error('Transaction error:', err);
      setResult({
        success: false,
        error: err.message || 'Transaction failed',
      });
    } finally {
      setLoading(false);
    }
  };

  if (!isConnected) {
    return null;
  }

  return (
    <div className="card">
      <h2 className="text-xl font-bold text-white mb-6">Send XLM Payment</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-300 text-sm font-semibold mb-2">
            Recipient Address *
          </label>
          <input
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="G..."
            className="input-field"
            required
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-gray-300 text-sm font-semibold mb-2">
            Amount (XLM) *
          </label>
          <input
            type="number"
            step="0.0000001"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="10.00"
            className="input-field"
            required
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-gray-300 text-sm font-semibold mb-2">
            Memo (optional)
          </label>
          <input
            type="text"
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="Payment for..."
            maxLength={28}
            className="input-field"
            disabled={loading}
          />
          <p className="text-gray-500 text-xs mt-1">
            {memo.length}/28 characters
          </p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Processing...
            </span>
          ) : (
            'Send Payment'
          )}
        </button>
      </form>

      {result && (
        <div
          className={`mt-6 p-4 rounded-lg border ${
            result.success
              ? 'bg-green-900/30 border-green-500'
              : 'bg-red-900/30 border-red-500'
          }`}
        >
          {result.success ? (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <svg
                  className="w-6 h-6 text-green-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-green-200 font-semibold">
                  Transaction Successful!
                </span>
              </div>
              <p className="text-gray-300 text-sm mb-2">Transaction Hash:</p>
              <code className="text-xs text-green-400 break-all block bg-gray-900 p-2 rounded">
                {result.hash}
              </code>
              <a
                href={`https://stellar.expert/explorer/testnet/tx/${result.hash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-stellar-blue hover:underline text-sm mt-3 inline-block"
              >
                View on Stellar Expert →
              </a>
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <svg
                  className="w-6 h-6 text-red-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-red-200 font-semibold">
                  Transaction Failed
                </span>
              </div>
              <p className="text-red-200 text-sm">{result.error}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SendPayment;
