import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import * as freighterApi from '@stellar/freighter-api';

interface WalletContextType {
  publicKey: string | null;
  isConnected: boolean;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  error: string | null;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};

interface WalletProviderProps {
  children: ReactNode;
}

export const WalletProvider: React.FC<WalletProviderProps> = ({ children }) => {
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check if wallet is already connected on mount
  useEffect(() => {
    checkConnection();
  }, []);

  const checkConnection = async () => {
    try {
      const connected = await freighterApi.isConnected();
      if (connected) {
        const result = await freighterApi.getAddress();
        const key = typeof result === 'string' ? result : result.address;
        setPublicKey(key);
        setIsWalletConnected(true);
      }
    } catch (err) {
      console.error('Error checking wallet connection:', err);
    }
  };

  const connectWallet = async () => {
    try {
      setError(null);
      
      // Check if Freighter is installed
      const allowed = await freighterApi.isAllowed();
      
      if (!allowed) {
        // Request access first
        await freighterApi.requestAccess();
      }

      // Get the wallet address
      const result = await freighterApi.getAddress();
      const key = typeof result === 'string' ? result : result.address;
      
      if (key) {
        setPublicKey(key);
        setIsWalletConnected(true);
      } else {
        throw new Error('Failed to get public key from Freighter');
      }
    } catch (err: any) {
      console.error('Error connecting wallet:', err);
      setError(err.message || 'Failed to connect wallet');
      throw err;
    }
  };

  const disconnectWallet = () => {
    setPublicKey(null);
    setIsWalletConnected(false);
    setError(null);
  };

  return (
    <WalletContext.Provider
      value={{
        publicKey,
        isConnected: isWalletConnected,
        connectWallet,
        disconnectWallet,
        error,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};
