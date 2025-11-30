import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Web3State, WalletConnectionResult, TransactionResult, VerificationResult, CertificateData } from '@/types/web3';
import { connectWalletConnect } from '@/services/walletConnect';
import {
  initializeWeb3,
  connectWallet as connectWalletService,
  disconnectWallet as disconnectWalletService,
  getConnectedAccount,
  issueCertificate as issueCertificateService,
  verifyCertificate as verifyCertificateService
} from '@/services/web3-nft';

interface Web3ContextType extends Web3State {
  connectWallet: () => Promise<WalletConnectionResult>;
  connectWithWalletConnect: () => Promise<WalletConnectionResult>;
  disconnectWallet: () => void;
  issueCertificate: (certificateData: CertificateData) => Promise<TransactionResult>;
  verifyCertificate: (certificateHash: string) => Promise<VerificationResult>;
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined);

export const useWeb3 = () => {
  const context = useContext(Web3Context);
  if (context === undefined) {
    throw new Error('useWeb3 must be used within a Web3Provider');
  }
  return context;
};

interface Web3ProviderProps {
  children: ReactNode;
}

export const Web3Provider: React.FC<Web3ProviderProps> = ({ children }) => {
  const [state, setState] = useState<Web3State>({
    isConnected: false,
    account: null,
    isInitializing: true,
    error: null,
  });

  // Initialize Web3 on mount
  useEffect(() => {
    const init = async () => {
      try {
        const initialized = await initializeWeb3();
        if (initialized) {
          const account = getConnectedAccount();
          if (account) {
            setState({
              isConnected: true,
              account,
              isInitializing: false,
              error: null,
            });
          } else {
            setState(prev => ({ ...prev, isInitializing: false }));
          }
        } else {
          setState({
            isConnected: false,
            account: null,
            isInitializing: false,
            error: 'Web3 not available. Please install MetaMask.',
          });
        }
      } catch (error) {
        setState({
          isConnected: false,
          account: null,
          isInitializing: false,
          error: 'Failed to initialize Web3',
        });
      }
    };

    init();
  }, []);

  const connectWallet = useCallback(async (): Promise<WalletConnectionResult> => {
    setState(prev => ({ ...prev, error: null }));

    const result = await connectWalletService();

    if (result.success && result.address) {
      setState({
        isConnected: true,
        account: result.address,
        isInitializing: false,
        error: null,
      });
    } else {
      setState(prev => ({
        ...prev,
        isConnected: false,
        account: null,
        error: result.error || 'Failed to connect wallet',
      }));
    }

    return result;
  }, []);

  const connectWithWalletConnect = useCallback(async (): Promise<WalletConnectionResult> => {
    setState(prev => ({ ...prev, error: null }));

    try {
      const result = await connectWalletConnect();

      setState({
        isConnected: true,
        account: result.account,
        isInitializing: false,
        error: null,
      });

      return { success: true, address: result.account };
    } catch (error: any) {
      const errorMessage = error.message || 'Failed to connect with WalletConnect';
      setState(prev => ({
        ...prev,
        isConnected: false,
        account: null,
        error: errorMessage,
      }));
      return { success: false, error: errorMessage };
    }
  }, []);

  const disconnectWallet = useCallback(() => {
    disconnectWalletService();
    setState({
      isConnected: false,
      account: null,
      isInitializing: false,
      error: null,
    });
  }, []);

  const issueCertificate = useCallback(async (certificateData: CertificateData): Promise<TransactionResult> => {
    if (!state.isConnected || !state.account) {
      return { success: false, error: 'Wallet not connected' };
    }

    setState(prev => ({ ...prev, error: null }));

    try {
      const result = await issueCertificateService(certificateData);
      return result;
    } catch (error: any) {
      const errorMessage = error.message || 'Failed to issue certificate';
      setState(prev => ({ ...prev, error: errorMessage }));
      return { success: false, error: errorMessage };
    }
  }, [state.isConnected, state.account]);

  const verifyCertificate = useCallback(async (certificateHash: string): Promise<VerificationResult> => {
    setState(prev => ({ ...prev, error: null }));

    try {
      const result = await verifyCertificateService(certificateHash);
      return result;
    } catch (error: any) {
      const errorMessage = error.message || 'Failed to verify certificate';
      setState(prev => ({ ...prev, error: errorMessage }));
      return { success: false, exists: false, error: errorMessage };
    }
  }, []);

  const value: Web3ContextType = {
    ...state,
    connectWallet,
    connectWithWalletConnect,
    disconnectWallet,
    issueCertificate,
    verifyCertificate,
  };

  return (
    <Web3Context.Provider value={value}>
      {children}
    </Web3Context.Provider>
  );
};
