# Quick Start Guide 🚀

Get your Stellar Payment Hub running in 5 minutes!

## Step 1: Install Freighter Wallet

1. Visit [freighter.app](https://www.freighter.app/)
2. Download and install the browser extension
3. Create a new wallet or import an existing one
4. **Important:** Switch to TESTNET in Freighter settings

## Step 2: Fund Your Testnet Account

1. Copy your public key from Freighter
2. Visit [Stellar Laboratory](https://laboratory.stellar.org/#account-creator?network=test)
3. Paste your public key
4. Click "Fund Account"
5. You'll receive 10,000 testnet XLM (free!)

## Step 3: Install & Run the App

```bash
# Clone the repository
git clone <your-repo-url>
cd stellar-white-belt

# Install dependencies
bun install

# Start development server
bun dev
```

The app will open at `http://localhost:5173`

## Step 4: Connect Your Wallet

1. Click "Connect Freighter Wallet"
2. Approve the connection in Freighter popup
3. Your balance will appear automatically!

## Step 5: Send Your First Transaction

1. Copy a friend's public key (or use your own)
2. Enter an amount (e.g., 10 XLM)
3. Add an optional memo
4. Click "Send Payment"
5. Approve in Freighter
6. Watch the success message with transaction hash!

## Troubleshooting

### "Please install Freighter wallet extension"
- Make sure Freighter is installed
- Refresh the page after installation

### "Failed to fetch balance"
- Your account might not be funded
- Visit Stellar Laboratory to fund it
- Make sure you're on TESTNET in Freighter

### Transaction fails
- Check you have enough XLM
- Verify the recipient address is valid
- Make sure both accounts are funded

## What's Next?

- Explore the transaction history
- Try sending to different addresses
- Check transactions on [Stellar Expert](https://stellar.expert/explorer/testnet)
- Deploy your app (see DEPLOYMENT.md)

## Need Help?

- Check the main [README.md](./README.md)
- Review [DEPLOYMENT.md](./DEPLOYMENT.md)
- Visit [Stellar Docs](https://developers.stellar.org/)

---

**Happy Building! 🌟**
