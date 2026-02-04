# 🌟 Stellar Payment Hub - White Belt Submission

A modern, full-featured Stellar dApp built for the Stellar Bootcamp White Belt Challenge (Level 1). This application enables users to connect their Freighter wallet, view XLM balances, send payments, and track transaction history on the Stellar testnet.

![Stellar Payment Hub](https://img.shields.io/badge/Stellar-Network-7B3FF2?style=for-the-badge&logo=stellar)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

### ✅ Core Requirements (White Belt Level 1)

- **Wallet Setup & Connection**
  - Freighter wallet integration with seamless connection/disconnection
  - Automatic connection state detection
  - Clear error handling with helpful messages

- **Balance Display**
  - Real-time XLM balance fetching
  - Beautiful, responsive balance display
  - Manual refresh capability
  - Helpful onboarding for unfunded accounts

- **Transaction Flow**
  - Send XLM to any Stellar address on testnet
  - Input validation (address, amount)
  - Optional memo field support
  - Transaction feedback with success/failure states
  - Transaction hash display with link to Stellar Expert

- **Transaction History**
  - View last 10 transactions for connected wallet
  - Detailed transaction information (type, amount, timestamp, counterparty)
  - Visual indicators for sent/received transactions
  - Direct links to Stellar Expert for each transaction

### 🎨 Additional Features

- **Modern, Responsive UI**
  - Beautiful gradient design with Stellar brand colors
  - Fully responsive (mobile, tablet, desktop)
  - Dark theme optimized for Web3 applications
  - Smooth animations and transitions

- **Developer Experience**
  - Built with TypeScript for type safety
  - Modular component architecture
  - React Context for global state management
  - Clean, maintainable code structure

## 🚀 Live Demo

> **Note:** This app runs on Stellar Testnet. You'll need testnet XLM to use all features.

[Insert your deployed app URL here]

## 📸 Screenshots

### 1. Wallet Connected State
![Wallet Connected](screenshots/wallet-connected.png)
*Freighter wallet successfully connected with public key displayed*

### 2. Balance Display
![Balance Display](screenshots/balance-display.png)
*Real-time XLM balance shown with refresh capability*

### 3. Send Payment Interface
![Send Payment](screenshots/send-payment.png)
*Clean interface for sending XLM with validation and feedback*

### 4. Successful Transaction
![Transaction Success](screenshots/transaction-success.png)
*Transaction confirmation with hash and link to explorer*

### 5. Transaction History
![Transaction History](screenshots/transaction-history.png)
*Complete transaction history with visual indicators*

## 🛠️ Tech Stack

- **Frontend Framework:** React 19 with TypeScript
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS 4
- **Blockchain:** Stellar SDK 13
- **Wallet Integration:** Freighter API 6
- **Package Manager:** Bun (as per project standards)

## 📦 Installation & Setup

### Prerequisites

- [Bun](https://bun.sh/) installed on your system
- [Freighter Wallet](https://www.freighter.app/) browser extension
- A Stellar testnet account with XLM

### Step-by-Step Guide

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd stellar-white-belt
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Start the development server**
   ```bash
   bun dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173`
   - The application should now be running!

### Setting Up Your Testnet Account

1. **Install Freighter Wallet**
   - Visit [freighter.app](https://www.freighter.app/)
   - Install the browser extension
   - Create a new wallet or import an existing one

2. **Switch to Testnet**
   - Open Freighter
   - Click the network dropdown
   - Select "Testnet"

3. **Fund Your Account**
   - Visit [Stellar Laboratory](https://laboratory.stellar.org/#account-creator?network=test)
   - Paste your public key
   - Click "Fund Account" to receive 10,000 testnet XLM

4. **Connect to the dApp**
   - Return to the application
   - Click "Connect Freighter Wallet"
   - Approve the connection in Freighter

## 🎯 Usage

### Connecting Your Wallet

1. Ensure Freighter is installed and set to Testnet
2. Click the "Connect Freighter Wallet" button
3. Approve the connection request in the Freighter popup
4. Your public key will be displayed once connected

### Viewing Your Balance

- Your XLM balance is automatically fetched upon connection
- Click the refresh icon to manually update your balance
- If your account isn't funded, a helpful link to the Stellar Laboratory is provided

### Sending a Payment

1. Ensure your wallet is connected
2. Enter the recipient's Stellar address (starts with 'G')
3. Enter the amount of XLM to send
4. (Optional) Add a memo (up to 28 characters)
5. Click "Send Payment"
6. Confirm the transaction in Freighter
7. View the transaction hash and success/failure message

### Viewing Transaction History

- Your last 10 transactions are automatically loaded
- Each transaction shows:
  - Type (Sent/Received)
  - Amount
  - Timestamp
  - Counterparty address
  - Success/failure status
- Click "View Details →" to see the transaction on Stellar Expert

## 📂 Project Structure

```
stellar-white-belt/
├── src/
│   ├── components/          # React components
│   │   ├── BalanceDisplay.tsx
│   │   ├── SendPayment.tsx
│   │   ├── TransactionHistory.tsx
│   │   └── WalletConnect.tsx
│   ├── context/             # React Context providers
│   │   └── WalletContext.tsx
│   ├── utils/               # Utility functions
│   │   └── stellar.ts       # Stellar SDK integration
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── screenshots/             # Application screenshots
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🔑 Key Components

### WalletContext
Global state management for wallet connection status and public key.

### WalletConnect
Handles Freighter wallet connection and disconnection with error handling.

### BalanceDisplay
Fetches and displays the user's XLM balance with refresh capability.

### SendPayment
Complete payment interface with validation, transaction signing, and feedback.

### TransactionHistory
Displays the last 10 transactions with detailed information and formatting.

## 🧪 Testing

To test the application:

1. **Connect Wallet**: Verify Freighter connection works
2. **Check Balance**: Confirm balance displays correctly
3. **Send Payment**: Try sending XLM to another testnet address
4. **Verify Transaction**: Check that transaction appears in history
5. **Disconnect**: Ensure disconnect clears state properly

### Test Addresses

You can send testnet XLM to any valid Stellar address. Here are some options:

- Use [Stellar Laboratory](https://laboratory.stellar.org/#account-creator?network=test) to create test accounts
- Send to yourself (your own public key)
- Use the faucet address: `GAIH3ULLFQ4DGSECF2AR555KZ4KNDGEKN4AFI4SU2M7B43MGK3QJZNSR`

## 🚢 Deployment

### Build for Production

```bash
bun run build
```

This creates an optimized production build in the `dist/` directory.

### Deploy Options

- **Vercel**: Connect your GitHub repo and deploy automatically
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Use `gh-pages` package
- **Fleek**: Perfect for Web3 projects

## ✅ White Belt Requirements Checklist

- [x] **Wallet Setup**: Freighter wallet integration on testnet
- [x] **Wallet Connection**: Connect and disconnect functionality
- [x] **Balance Handling**: Fetch and display XLM balance
- [x] **Transaction Flow**: Send XLM with transaction feedback
- [x] **Success/Failure States**: Clear transaction result display
- [x] **Transaction Hash**: Hash displayed with link to explorer
- [x] **Public GitHub Repository**: Code available on GitHub
- [x] **README.md**: Complete documentation with setup instructions
- [x] **Screenshots**: All required screenshots included
- [x] **Development Standards**: Clean code, error handling, good UI

## 🎓 What I Learned

Building this project taught me:

- Stellar SDK integration and transaction building
- Freighter wallet connection flow
- Horizon API for fetching account data and transactions
- TypeScript for better code quality
- React Context for state management
- Modern UI/UX principles for Web3 applications

## 🔗 Useful Links

- [Stellar Documentation](https://developers.stellar.org/)
- [Freighter Wallet](https://www.freighter.app/)
- [Stellar Laboratory](https://laboratory.stellar.org/)
- [Stellar Expert (Testnet)](https://stellar.expert/explorer/testnet)
- [Stellar SDK Documentation](https://stellar.github.io/js-stellar-sdk/)

## 📝 License

MIT License - feel free to use this code for learning and building!

## 🙏 Acknowledgments

- Stellar Development Foundation for the excellent documentation
- Stellar Bootcamp team for organizing this challenge
- Freighter team for the smooth wallet integration

---

**Built with ❤️ for Stellar Bootcamp White Belt Challenge**

*Network: Testnet | Level: 1 - White Belt | Status: Complete*
