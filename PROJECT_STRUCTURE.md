# Project Structure

This document explains the organization of the Stellar Payment Hub codebase.

## Directory Tree

```
stellar-white-belt/
├── src/
│   ├── components/          # React UI components
│   │   ├── BalanceDisplay.tsx       # Shows XLM balance
│   │   ├── SendPayment.tsx          # Payment form component
│   │   ├── TransactionHistory.tsx   # Transaction list viewer
│   │   └── WalletConnect.tsx        # Wallet connection button
│   ├── context/             # React Context API
│   │   └── WalletContext.tsx        # Global wallet state
│   ├── utils/               # Utility functions
│   │   └── stellar.ts               # Stellar SDK integration
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles + custom CSS
├── public/                  # Static assets
├── screenshots/             # Application screenshots
├── dist/                    # Build output (generated)
├── node_modules/            # Dependencies (generated)
├── package.json             # Project metadata & scripts
├── tsconfig.json            # TypeScript configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
├── vite.config.ts           # Vite build configuration
├── vercel.json              # Vercel deployment config
├── .gitignore               # Git ignore rules
├── README.md                # Main documentation
├── QUICKSTART.md            # Quick start guide
├── DEPLOYMENT.md            # Deployment instructions
└── PROJECT_STRUCTURE.md     # This file
```

## Core Files Explained

### `src/main.tsx`
Entry point of the application. Renders the root `App` component.

### `src/App.tsx`
Main application component that:
- Wraps everything in `WalletProvider`
- Renders the header with branding
- Displays all main components
- Includes getting started guide

### `src/context/WalletContext.tsx`
Global state management for wallet:
- `publicKey`: User's Stellar address
- `isConnected`: Connection status
- `connectWallet()`: Connect Freighter
- `disconnectWallet()`: Disconnect wallet
- `error`: Connection errors

### `src/components/WalletConnect.tsx`
Wallet connection interface:
- Connect button with loading state
- Shows connected address when active
- Disconnect button
- Error display with helpful links

### `src/components/BalanceDisplay.tsx`
Balance viewer:
- Fetches XLM balance from Horizon
- Real-time updates
- Manual refresh button
- Error handling with funding links

### `src/components/SendPayment.tsx`
Payment form:
- Input validation (address, amount)
- Memo field (optional)
- Transaction signing via Freighter
- Success/failure feedback
- Transaction hash with explorer link

### `src/components/TransactionHistory.tsx`
Transaction list:
- Fetches last 10 transactions
- Shows type (sent/received)
- Displays amounts and timestamps
- Links to Stellar Expert
- Auto-refresh capability

### `src/utils/stellar.ts`
Stellar SDK integration:
- `getAccountBalance()`: Fetch balance
- `sendPayment()`: Send XLM transaction
- `getTransactionHistory()`: Fetch transactions
- `signTransactionWithFreighter()`: Sign with wallet
- Helper functions for formatting

### `src/index.css`
Global styles:
- Tailwind CSS imports
- Custom color theme
- Custom component classes (btn-primary, card, etc.)
- Typography and resets

## Component Communication

```
App
├── WalletProvider (Context)
│   ├── WalletConnect
│   ├── BalanceDisplay
│   │   └── uses: getAccountBalance()
│   ├── SendPayment
│   │   └── uses: sendPayment(), signTransaction()
│   └── TransactionHistory
│       └── uses: getTransactionHistory()
```

## State Management

### Global State (WalletContext)
- Wallet connection status
- User's public key
- Connection errors

### Local Component State
Each component manages its own:
- Loading states
- Form inputs
- API responses
- UI states (success/error)

## Key Technologies

### Frontend
- **React 19**: UI framework
- **TypeScript 5.9**: Type safety
- **Vite 7**: Build tool & dev server
- **Tailwind CSS 4**: Utility-first CSS

### Blockchain
- **Stellar SDK 13**: Blockchain interactions
- **Freighter API 6**: Wallet integration
- **Horizon API**: Testnet queries

### Tooling
- **Bun**: Package manager & runtime
- **ESLint**: Code linting
- **PostCSS**: CSS processing

## API Integrations

### Freighter Wallet API
```typescript
import * as freighterApi from '@stellar/freighter-api';

// Check connection
await freighterApi.isConnected();

// Request access
await freighterApi.requestAccess();

// Get address
const result = await freighterApi.getAddress();
const address = result.address;

// Sign transaction
await freighterApi.signTransaction(xdr, options);
```

### Stellar Horizon API
```typescript
import * as StellarSdk from 'stellar-sdk';

const server = new StellarSdk.Horizon.Server(
  'https://horizon-testnet.stellar.org'
);

// Load account
await server.loadAccount(publicKey);

// Submit transaction
await server.submitTransaction(signedTx);

// Fetch transactions
await server.transactions().forAccount(publicKey).call();
```

## Build Process

1. **Development**: `bun dev`
   - Vite dev server with HMR
   - Runs on `localhost:5173`
   - Fast refresh for components

2. **Production Build**: `bun run build`
   - TypeScript compilation
   - Vite production build
   - CSS optimization with Tailwind
   - Output to `dist/` folder

3. **Preview**: `bun run preview`
   - Preview production build locally
   - Useful for testing before deployment

## Error Handling Strategy

### Network Errors
- Caught and displayed to user
- Helpful error messages
- Links to relevant resources

### Wallet Errors
- Check if Freighter installed
- Verify correct network
- Clear connection instructions

### Transaction Errors
- Validate inputs before submission
- Display specific error messages
- Show transaction hash on success

## Performance Optimizations

- **Code Splitting**: Dynamic imports where possible
- **Lazy Loading**: Components load as needed
- **Memoization**: Prevent unnecessary re-renders
- **Asset Optimization**: Minified CSS/JS in production

## Security Considerations

- **No Private Keys**: All signing via Freighter
- **Input Validation**: Validate all user inputs
- **XSS Prevention**: React's built-in protection
- **HTTPS Only**: Required for wallet integration

## Testing Strategy

### Manual Testing Checklist
- [ ] Wallet connection works
- [ ] Balance displays correctly
- [ ] Can send transactions
- [ ] Transaction history loads
- [ ] Error states display properly
- [ ] Disconnect works correctly
- [ ] Responsive on mobile
- [ ] All links work

### Future Testing
Consider adding:
- Unit tests (Vitest)
- Component tests (React Testing Library)
- E2E tests (Playwright)
- Integration tests for Stellar SDK calls

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

Supported platforms:
- Vercel (recommended)
- Netlify
- GitHub Pages
- Fleek (Web3 hosting)

## Contributing

When contributing:
1. Follow existing code style
2. Use TypeScript strictly
3. Add proper error handling
4. Test all changes manually
5. Update documentation

## Future Enhancements

Potential improvements:
- Add support for multiple assets
- Implement memo types (hash, id)
- Add transaction filtering/search
- Show USD value conversions
- Add address book feature
- Support for path payments
- NFT display (SEP-0008)
- Multi-signature support

---

**Note:** This is a testnet application. Moving to mainnet requires additional security audits and testing.
