# Testing Guide 🧪

This guide will help you thoroughly test your Stellar Payment Hub before submission.

## Prerequisites

Before testing, ensure you have:
- ✅ Freighter wallet extension installed
- ✅ Freighter set to TESTNET mode
- ✅ A funded testnet account (10,000 XLM from Stellar Laboratory)
- ✅ Dev server running (`bun dev` at `http://localhost:5173`)

## Test Plan

### Phase 1: Basic Setup (5 minutes)

#### 1.1 Freighter Installation
- [ ] Visit [freighter.app](https://www.freighter.app/)
- [ ] Install the extension
- [ ] Create or import a wallet
- [ ] **Switch to TESTNET** (very important!)
- [ ] Copy your public key

#### 1.2 Fund Testnet Account
- [ ] Visit [Stellar Laboratory](https://laboratory.stellar.org/#account-creator?network=test)
- [ ] Paste your public key
- [ ] Click "Fund Account"
- [ ] Verify you received 10,000 XLM
- [ ] Optional: Create a second test account for sending

#### 1.3 Application Startup
- [ ] Open terminal in project directory
- [ ] Run `bun dev`
- [ ] Open `http://localhost:5173` in browser
- [ ] Verify app loads without errors
- [ ] Open browser console (F12) - check for errors

**Expected Result**: App loads, no console errors, shows "Connect Freighter Wallet" button

---

### Phase 2: Wallet Connection (10 minutes)

#### 2.1 Initial Connection
- [ ] Click "Connect Freighter Wallet" button
- [ ] Freighter popup should appear
- [ ] Approve the connection
- [ ] Verify your address appears (shortened)
- [ ] Check that "Connected" indicator is green
- [ ] Look for your balance to load

**Expected Result**: 
- Address displayed: `GABC...XYZ` format
- Green dot next to "Connected:"
- Balance appears (should be ~10,000 XLM)

#### 2.2 Connection Persistence
- [ ] Refresh the page (F5)
- [ ] Verify you're still connected
- [ ] Balance should reload automatically

**Expected Result**: Connection persists across refreshes

#### 2.3 Disconnection
- [ ] Click "Disconnect" button
- [ ] Verify wallet disconnects
- [ ] Balance display disappears
- [ ] Transaction form disappears
- [ ] History disappears
- [ ] "Connect" button reappears

**Expected Result**: Clean disconnection, UI updates properly

#### 2.4 Reconnection
- [ ] Click "Connect Freighter Wallet" again
- [ ] Approve in Freighter
- [ ] Everything loads again

**Expected Result**: Can reconnect successfully

---

### Phase 3: Balance Display (5 minutes)

#### 3.1 Initial Balance Load
- [ ] Connect wallet
- [ ] Wait for balance to load
- [ ] Verify amount is correct (~10,000 XLM)
- [ ] Check formatting (commas, decimals)
- [ ] Verify "Updated" timestamp appears

**Expected Result**: 
- Balance: `10,000.0000000 XLM` (or similar)
- Timestamp shows current time

#### 3.2 Balance Refresh
- [ ] Click the refresh icon ↻
- [ ] Balance should reload
- [ ] "Updated" timestamp should update
- [ ] Check console for no errors

**Expected Result**: Balance refreshes, timestamp updates

#### 3.3 Unfunded Account Error (Optional)
If you have an unfunded account:
- [ ] Disconnect current wallet
- [ ] Create new wallet in Freighter (don't fund it)
- [ ] Try connecting unfunded account
- [ ] Verify helpful error message appears
- [ ] Check that link to Stellar Laboratory is shown

**Expected Result**: Clear error with funding instructions

---

### Phase 4: Send Transaction (20 minutes)

#### 4.1 Prepare Second Account
- [ ] Create or use a second testnet account
- [ ] Copy the second account's public key
- [ ] This will be your recipient

#### 4.2 Valid Transaction
- [ ] In "Send XLM Payment" form:
  - Recipient: Paste second account's address
  - Amount: Enter `10` (10 XLM)
  - Memo: Enter `Test payment` (optional)
- [ ] Click "Send Payment"
- [ ] Freighter popup appears
- [ ] Review transaction details
- [ ] Approve transaction
- [ ] Wait for success message

**Expected Result**:
- ✅ Green success message
- Transaction hash displayed
- Link to Stellar Expert works
- Balance updates automatically
- Transaction appears in history

#### 4.3 Transaction Hash Link
- [ ] Click "View on Stellar Expert →"
- [ ] New tab opens
- [ ] Stellar Expert shows your transaction
- [ ] Transaction shows as "Success"
- [ ] Details match (amount, memo, etc.)

**Expected Result**: Transaction visible on Stellar Expert

#### 4.4 Invalid Address
- [ ] Recipient: Enter `INVALID_ADDRESS`
- [ ] Amount: Enter `10`
- [ ] Click "Send Payment"

**Expected Result**: Error message about invalid recipient address

#### 4.5 Invalid Amount
- [ ] Recipient: Valid address
- [ ] Amount: Enter `-5` (negative)
- [ ] Click "Send Payment"

**Expected Result**: Error message about invalid amount

#### 4.6 Amount = 0
- [ ] Recipient: Valid address
- [ ] Amount: Enter `0`
- [ ] Click "Send Payment"

**Expected Result**: Error message about invalid amount

#### 4.7 Very Large Amount
- [ ] Recipient: Valid address
- [ ] Amount: Enter `99999999` (more than you have)
- [ ] Click "Send Payment"
- [ ] Approve in Freighter (if it gets that far)

**Expected Result**: Transaction fails with insufficient balance error

#### 4.8 Memo Test
- [ ] Send transaction with 28-character memo
- [ ] Verify it works
- [ ] Try 29 characters
- [ ] Should be prevented by maxLength

**Expected Result**: Memo limited to 28 characters

#### 4.9 Multiple Transactions
- [ ] Send 3-5 small transactions
- [ ] Each to different amounts
- [ ] Some with memos, some without
- [ ] Verify all succeed

**Expected Result**: All transactions complete successfully

---

### Phase 5: Transaction History (10 minutes)

#### 5.1 History Load
- [ ] After sending transactions, check history section
- [ ] Verify your sent transactions appear
- [ ] Check that details are correct:
  - Type: "Sent"
  - Amount: Correct value
  - To: Correct recipient
  - Date: Recent
  - Status: Success

**Expected Result**: All recent transactions visible

#### 5.2 Received Transactions (Optional)
If someone sends you XLM:
- [ ] Have another account send you XLM
- [ ] Refresh or wait for auto-update
- [ ] Verify received transaction shows
- [ ] Check it's marked as "Received"
- [ ] Amount should have "+" prefix
- [ ] "From" address should be shown

**Expected Result**: Received transactions show correctly

#### 5.3 Transaction Details
For each transaction:
- [ ] Verify icon (↑ for sent, ← for received)
- [ ] Check success/failed badge
- [ ] Verify amount formatting
- [ ] Check date/time is correct
- [ ] Click "View Details →" link

**Expected Result**: All details accurate, links work

#### 5.4 History Refresh
- [ ] Click refresh icon on history
- [ ] List should reload
- [ ] New transactions appear (if any)

**Expected Result**: History updates on demand

---

### Phase 6: UI/UX Testing (10 minutes)

#### 6.1 Responsive Design
- [ ] Open browser DevTools (F12)
- [ ] Toggle device toolbar (mobile view)
- [ ] Test at different screen sizes:
  - Mobile: 375px width
  - Tablet: 768px width
  - Desktop: 1920px width
- [ ] Verify everything looks good
- [ ] No horizontal scroll
- [ ] Buttons are tappable
- [ ] Text is readable

**Expected Result**: Works well on all screen sizes

#### 6.2 Loading States
- [ ] Watch for loading indicators during:
  - Wallet connection
  - Balance fetch
  - Transaction sending
  - History loading
- [ ] Verify spinners show
- [ ] Verify "Processing..." text appears

**Expected Result**: Clear feedback during async operations

#### 6.3 Buttons & Interactions
- [ ] Hover over buttons (desktop)
- [ ] Verify hover effects work
- [ ] Click disabled buttons
- [ ] Verify they don't trigger actions
- [ ] Test all links
- [ ] Verify external links open in new tabs

**Expected Result**: All interactions smooth and intuitive

#### 6.4 Accessibility
- [ ] Tab through all interactive elements
- [ ] Verify tab order is logical
- [ ] Check focus indicators are visible
- [ ] Test form submission with Enter key

**Expected Result**: Keyboard navigation works

---

### Phase 7: Error Handling (10 minutes)

#### 7.1 No Freighter Installed
- [ ] Disable Freighter extension (or test in different browser)
- [ ] Try connecting
- [ ] Verify error message
- [ ] Check for link to download Freighter

**Expected Result**: Helpful error with download link

#### 7.2 Wrong Network
- [ ] Switch Freighter to PUBLIC (mainnet)
- [ ] Try using the app
- [ ] Verify appropriate behavior

**Expected Result**: Either error or warning (transactions won't work on mainnet with testnet app)

#### 7.3 Rejected Transaction
- [ ] Start transaction
- [ ] Reject in Freighter popup
- [ ] Verify error message

**Expected Result**: Clear "Transaction rejected" message

#### 7.4 Network Issues (Optional)
- [ ] Disconnect internet briefly
- [ ] Try loading balance
- [ ] Verify error handling

**Expected Result**: Network error displayed

---

### Phase 8: Edge Cases (5 minutes)

#### 8.1 Very Small Amount
- [ ] Send `0.0000001` XLM
- [ ] Should work (it's 1 stroop)

#### 8.2 Decimal Precision
- [ ] Try `10.1234567` XLM
- [ ] Try `10.12345678` (8 decimals - too many)
- [ ] Verify 7 decimal places maximum

#### 8.3 Self-Send
- [ ] Send to your own address
- [ ] Should work (but why? 😄)
- [ ] Balance stays the same (minus fees)

#### 8.4 Rapid Clicks
- [ ] Click "Send Payment" multiple times rapidly
- [ ] Should only send once (button disabled)

**Expected Result**: All edge cases handled gracefully

---

### Phase 9: Performance (5 minutes)

#### 9.1 Page Load
- [ ] Close and reopen app
- [ ] Time how long it takes to fully load
- [ ] Should be < 3 seconds

#### 9.2 Transaction Speed
- [ ] Send transaction
- [ ] Time from submit to confirmation
- [ ] Should be < 10 seconds on testnet

#### 9.3 History Load
- [ ] Time history initial load
- [ ] Should be < 5 seconds

**Expected Result**: Snappy performance throughout

---

### Phase 10: Browser Compatibility (Optional, 15 minutes)

Test in multiple browsers:
- [ ] Chrome / Chromium
- [ ] Brave
- [ ] Edge
- [ ] Firefox (if Freighter supports)

**Expected Result**: Works consistently across browsers

---

## Test Results Template

Use this template to document your testing:

```markdown
## Test Results - [Date]

### Environment
- Browser: Chrome 130
- Freighter: v5.x.x
- Account: GABC...XYZ
- Initial Balance: 10,000 XLM

### Tests Performed
- [x] Wallet connection: ✅ PASS
- [x] Balance display: ✅ PASS
- [x] Send transaction: ✅ PASS
- [x] Transaction history: ✅ PASS
- [x] Error handling: ✅ PASS
- [x] Mobile responsiveness: ✅ PASS

### Issues Found
None - all tests passed!

### Notes
- Transaction confirmation is fast (~3 seconds)
- UI is smooth and responsive
- Error messages are helpful
```

---

## Common Issues & Solutions

### Issue: "Please install Freighter"
**Solution**: Install Freighter extension and refresh page

### Issue: Balance shows as 0
**Solution**: Fund account via Stellar Laboratory

### Issue: Transaction fails silently
**Solution**: Check browser console for errors

### Issue: History doesn't load
**Solution**: Make sure account has some transactions

### Issue: Freighter doesn't pop up
**Solution**: Check if popup was blocked, click Freighter icon manually

---

## Automated Testing (Future)

For future improvements, consider adding:
- Unit tests with Vitest
- Component tests with React Testing Library
- E2E tests with Playwright
- Stellar SDK mock for faster tests

---

## After Testing Checklist

- [ ] All core features work
- [ ] No console errors
- [ ] Error messages are helpful
- [ ] UI is responsive
- [ ] Performance is good
- [ ] Ready for screenshots
- [ ] Ready for deployment

---

## Taking Screenshots

After successful testing:

1. **Wallet Connected**: Show connected state with full balance
2. **Balance Display**: Highlight the balance card
3. **Send Payment**: Fill out form with valid data
4. **Transaction Success**: Show success message with hash
5. **Transaction History**: Show list with multiple transactions

Tips:
- Use fullscreen screenshots
- Clean UI (no dev tools visible)
- Show complete information
- Use good lighting/contrast
- Save as PNG for quality

---

**Testing Complete! 🎉**

If all tests pass, you're ready to:
1. Deploy the application
2. Take screenshots
3. Submit to Stellar Bootcamp

**Good luck! 🌟**
