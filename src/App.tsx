import { WalletProvider } from './context/WalletContext';
import WalletConnect from './components/WalletConnect';
import BalanceDisplay from './components/BalanceDisplay';
import SendPayment from './components/SendPayment';
import TransactionHistory from './components/TransactionHistory';

function App() {
  return (
    <WalletProvider>
      <div className="min-h-screen bg-gradient-to-br from-stellar-dark via-gray-900 to-gray-800">
        {/* Header */}
        <header className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-stellar-purple to-stellar-blue rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">
                    Stellar Payment Hub
                  </h1>
                  <p className="text-gray-400 text-sm">
                    Send XLM on Stellar Testnet
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-blue-600/20 border border-blue-500 rounded-lg">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span className="text-blue-400 text-sm font-semibold">
                  TESTNET
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Welcome to Your{' '}
              <span className="bg-gradient-to-r from-stellar-purple to-stellar-blue bg-clip-text text-transparent">
                Stellar Wallet
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Connect your Freighter wallet to view your balance, send XLM
              payments, and track your transaction history on the Stellar
              testnet.
            </p>
          </div>

          {/* Wallet Connection */}
          <div className="mb-12">
            <WalletConnect />
          </div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <BalanceDisplay />
            <SendPayment />
          </div>

          {/* Transaction History */}
          <div className="mb-8">
            <TransactionHistory />
          </div>

          {/* Footer Info */}
          <div className="mt-16 bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-bold text-white mb-4">
              Getting Started
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <div className="flex items-center gap-2 text-stellar-purple font-semibold mb-2">
                  <span className="bg-stellar-purple text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
                    1
                  </span>
                  Install Freighter
                </div>
                <p className="text-gray-400">
                  Download the Freighter browser extension and create a new
                  wallet.
                </p>
                <a
                  href="https://www.freighter.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stellar-blue hover:underline mt-2 inline-block"
                >
                  Get Freighter →
                </a>
              </div>
              <div>
                <div className="flex items-center gap-2 text-stellar-blue font-semibold mb-2">
                  <span className="bg-stellar-blue text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
                    2
                  </span>
                  Fund Your Account
                </div>
                <p className="text-gray-400">
                  Use the Stellar Laboratory to get free testnet XLM.
                </p>
                <a
                  href="https://laboratory.stellar.org/#account-creator?network=test"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stellar-blue hover:underline mt-2 inline-block"
                >
                  Get Testnet XLM →
                </a>
              </div>
              <div>
                <div className="flex items-center gap-2 text-green-400 font-semibold mb-2">
                  <span className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
                    3
                  </span>
                  Start Transacting
                </div>
                <p className="text-gray-400">
                  Connect your wallet and start sending XLM payments on
                  testnet!
                </p>
              </div>
            </div>
          </div>

          {/* Project Info */}
          <div className="mt-8 text-center text-gray-500 text-sm">
            <p>
              Built for Stellar White Belt Challenge | Level 1 Submission
            </p>
            <p className="mt-2">
              Powered by{' '}
              <a
                href="https://www.stellar.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stellar-blue hover:underline"
              >
                Stellar
              </a>{' '}
              &{' '}
              <a
                href="https://www.freighter.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stellar-blue hover:underline"
              >
                Freighter
              </a>
            </p>
          </div>
        </main>
      </div>
    </WalletProvider>
  );
}

export default App;
