import { useState, useEffect, useCallback } from 'react';
import { Web3State, WalletConnectionResult, TransactionResult, VerificationResult, CertificateData } from '@/types/web3';
import {
  initializeWeb3,
  connectWallet as connectWalletService,
  disconnectWallet as disconnectWalletService,
  getConnectedAccount,
  issueCertificate as issueCertificateService,
  verifyCertificate as verifyCertificateService
} from '@/services/web3-nft';

export const useWeb3 = () => {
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

  return {
    ...state,
    connectWallet,
    disconnectWallet,
    issueCertificate,
    verifyCertificate,
  };
};
