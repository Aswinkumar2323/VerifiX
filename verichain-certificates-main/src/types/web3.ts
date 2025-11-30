export interface Certificate {
  recipientName: string;
  courseName: string;
  issueDate: string;
  issuerName: string;
}

export interface CertificateData extends Certificate {}

export interface Web3State {
  isConnected: boolean;
  account: string | null;
  isInitializing: boolean;
  error: string | null;
}

export interface TransactionResult {
  success: boolean;
  hash?: string;
  txHash?: string;
  error?: string;
}

export interface VerificationResult {
  success: boolean;
  exists: boolean;
  certificate?: Certificate;
  error?: string;
}

export interface WalletConnectionResult {
  success: boolean;
  address?: string;
  error?: string;
}

export interface CertificateFormData {
  recipientName: string;
  courseName: string;
  issueDate: Date;
  issuerName: string;
}
