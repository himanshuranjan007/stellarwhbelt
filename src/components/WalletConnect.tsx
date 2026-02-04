import React from 'react';
import { useWallet } from '../context/WalletContext';
import { shortenAddress } from '../utils/stellar';

const WalletConnect: React.FC = () => {
  const { publicKey, isConnected, connectWallet, disconnectWallet, error } = useWallet();
  const [loading, setLoading] = React.useState(false);

  const handleConnect = async () => {
    setLoading(true);
    try {
      await connectWallet();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {!isConnected ? (
        <div className="text-center">
          <button
            onClick={handleConnect}
            disabled={loading}
            className="btn-primary"
          >
            {loading ? 'Connecting...' : 'Connect Freighter Wallet'}
          </button>
          {error && (
            <div className="mt-4 p-4 bg-red-900/50 border border-red-500 rounded-lg text-red-200">
              <p className="font-semibold">Error:</p>
              <p className="text-sm">{error}</p>
              {error.includes('install') && (
                <a
                  href="https://www.freighter.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stellar-blue hover:underline text-sm mt-2 inline-block"
                >
                  Download Freighter →
                </a>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="flex items-center gap-4 bg-gray-800 px-6 py-3 rounded-lg border border-gray-700">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-gray-400 text-sm">Connected:</span>
            <code className="text-stellar-blue font-mono">
              {shortenAddress(publicKey || '', 6)}
            </code>
          </div>
          <button
            onClick={disconnectWallet}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
          >
            Disconnect
          </button>
        </div>
      )}
    </div>
  );
};

export default WalletConnect;
