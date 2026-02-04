import * as StellarSdk from 'stellar-sdk';

// Use Stellar testnet
export const server = new StellarSdk.Horizon.Server('https://horizon-testnet.stellar.org');
export const network = StellarSdk.Networks.TESTNET;

export interface Transaction {
  id: string;
  created_at: string;
  type: string;
  from?: string;
  to?: string;
  amount?: string;
  asset_type?: string;
  successful: boolean;
}

/**
 * Fetch account balance for a given public key
 */
export async function getAccountBalance(publicKey: string): Promise<string> {
  try {
    const account = await server.loadAccount(publicKey);
    const nativeBalance = account.balances.find(
      (balance) => balance.asset_type === 'native'
    );
    return nativeBalance ? (nativeBalance as any).balance : '0';
  } catch (error) {
    console.error('Error fetching balance:', error);
    throw new Error('Failed to fetch balance. Make sure the account is funded.');
  }
}

/**
 * Send XLM payment to a destination address
 */
export async function sendPayment(
  sourcePublicKey: string,
  destinationPublicKey: string,
  amount: string,
  memo?: string
): Promise<{ hash: string; success: boolean }> {
  try {
    // Validate destination account exists
    await server.loadAccount(destinationPublicKey);
    
    // Load source account
    const sourceAccount = await server.loadAccount(sourcePublicKey);
    
    // Build transaction
    const transaction = new StellarSdk.TransactionBuilder(sourceAccount, {
      fee: StellarSdk.BASE_FEE,
      networkPassphrase: network,
    })
      .addOperation(
        StellarSdk.Operation.payment({
          destination: destinationPublicKey,
          asset: StellarSdk.Asset.native(),
          amount: amount,
        })
      )
      .setTimeout(180);
    
    // Add memo if provided
    if (memo) {
      transaction.addMemo(StellarSdk.Memo.text(memo));
    }
    
    const builtTransaction = transaction.build();
    
    // Sign transaction with Freighter
    const signedTransaction = await signTransactionWithFreighter(
      builtTransaction.toXDR()
    );
    
    // Submit transaction
    const transactionResult = await server.submitTransaction(signedTransaction);
    
    return {
      hash: transactionResult.hash,
      success: transactionResult.successful,
    };
  } catch (error: any) {
    console.error('Error sending payment:', error);
    throw new Error(error.message || 'Failed to send payment');
  }
}

/**
 * Sign transaction using Freighter wallet
 */
async function signTransactionWithFreighter(xdr: string): Promise<StellarSdk.Transaction> {
  const { signTransaction } = await import('@stellar/freighter-api');
  const result = await signTransaction(xdr, {
    networkPassphrase: network,
  });
  
  // Handle the result properly
  if (typeof result === 'string') {
    return StellarSdk.TransactionBuilder.fromXDR(result, network) as StellarSdk.Transaction;
  } else if (result && 'signedTxXdr' in result) {
    return StellarSdk.TransactionBuilder.fromXDR((result as any).signedTxXdr, network) as StellarSdk.Transaction;
  }
  
  throw new Error('Invalid response from Freighter');
}

/**
 * Fetch transaction history for an account
 */
export async function getTransactionHistory(
  publicKey: string,
  limit: number = 10
): Promise<Transaction[]> {
  try {
    const transactions = await server
      .transactions()
      .forAccount(publicKey)
      .limit(limit)
      .order('desc')
      .call();
    
    const formattedTransactions: Transaction[] = [];
    
    for (const tx of transactions.records) {
      // Fetch operations for each transaction
      const operations = await server
        .operations()
        .forTransaction(tx.id)
        .call();
      
      const paymentOps = operations.records.filter(
        (op: any) => op.type === 'payment' || op.type === 'create_account'
      );
      
      if (paymentOps.length > 0) {
        const op: any = paymentOps[0];
        formattedTransactions.push({
          id: tx.id,
          created_at: tx.created_at,
          type: op.type,
          from: op.from || op.funder,
          to: op.to || op.account,
          amount: op.amount || op.starting_balance,
          asset_type: op.asset_type,
          successful: tx.successful,
        });
      } else {
        formattedTransactions.push({
          id: tx.id,
          created_at: tx.created_at,
          type: 'other',
          successful: tx.successful,
        });
      }
    }
    
    return formattedTransactions;
  } catch (error) {
    console.error('Error fetching transaction history:', error);
    return [];
  }
}

/**
 * Format large numbers for display
 */
export function formatAmount(amount: string | number): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 7,
  }).format(num);
}

/**
 * Shorten address for display
 */
export function shortenAddress(address: string, chars: number = 4): string {
  return `${address.substring(0, chars)}...${address.substring(address.length - chars)}`;
}

/**
 * Validate Stellar public key
 */
export function isValidPublicKey(publicKey: string): boolean {
  return StellarSdk.StrKey.isValidEd25519PublicKey(publicKey);
}
