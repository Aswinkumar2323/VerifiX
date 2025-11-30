#  - Blockchain Certificate Platform

![CertiChain](https://img.shields.io/badge/CertiChain-Blockchain%20Certificates-blue?style=for-the-badge&logo=ethereum)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=flat-square&logo=typescript)
![Web3.js](https://img.shields.io/badge/Web3.js-4.16.0-F16822?style=flat-square&logo=web3.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC?style=flat-square&logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-5.4.19-646CFF?style=flat-square&logo=vite)

A modern, secure, and tamper-proof certificate issuance and verification platform built on blockchain technology. Issue certificates that are immutable, verifiable, and transparent using smart contracts.

## 🌟 Features

### ✨ Core Functionality
- **Certificate Issuance**: Create tamper-proof certificates with recipient details, course information, and issuer credentials
- **Blockchain Verification**: Verify certificate authenticity directly from the blockchain
- **Real-time Validation**: Instant verification with detailed certificate information
- **Secure Hashing**: Uses Keccak-256 hashing for certificate integrity

### 🔐 Security & Trust
- **Immutable Records**: Certificates stored permanently on the blockchain
- **Cryptographic Security**: SHA-3 (Keccak-256) hashing algorithm
- **Smart Contract Integration**: Solidity-based certificate management
- **Wallet Integration**: MetaMask and Web3 wallet support

### 🎨 User Experience
- **Modern UI**: Beautiful glass-morphism design with smooth animations
- **Responsive Design**: Optimized for desktop and mobile devices
- **Real-time Feedback**: Toast notifications and loading states
- **Form Validation**: Comprehensive input validation with error handling

### 🛠️ Technical Features
- **TypeScript**: Full type safety and better developer experience
- **React Query**: Efficient data fetching and caching
- **React Hook Form**: Performant form handling with validation
- **Context API**: Global state management for Web3 integration

## 🚀 Quick Start

### Prerequisites

Before running this project, make sure you have:

- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager
- **MetaMask** browser extension or any Web3-compatible wallet
- **Smart Contract Deployed**: Certificate contract deployed on a blockchain network

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd verichain-certificates-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - Ensure MetaMask is installed and configured
   - Connect to the appropriate blockchain network where the certificate contract is deployed

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to `http://localhost:8080`
   - Connect your wallet when prompted

## 📋 Usage

### Issuing Certificates

1. **Connect Wallet**: Click "Connect Wallet" and approve the MetaMask connection
2. **Fill Certificate Details**:
   - Recipient Name
   - Course Name
   - Issue Date (select from calendar)
   - Issuer Name
3. **Issue Certificate**: Click "Issue Certificate" to create the blockchain transaction
4. **Copy Hash**: Save the generated certificate hash for future verification

### Verifying Certificates

1. **Navigate to Verify Page**: Use the navigation to go to the verification section
2. **Enter Certificate Hash**: Paste the certificate hash in the input field
3. **Verify**: Click "Verify Certificate" to check authenticity
4. **View Details**: See complete certificate information if valid

## 🏗️ Architecture

### Project Structure
```
verichain-certificates-main/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── ui/            # shadcn/ui components
│   │   ├── CertificateForm.tsx
│   │   ├── VerificationPanel.tsx
│   │   ├── WalletConnect.tsx
│   │   └── Navigation.tsx
│   ├── contexts/           # React Context providers
│   │   └── Web3Context.tsx # Global Web3 state management
│   ├── hooks/             # Custom React hooks
│   │   └── useWeb3.ts     # Web3 utilities 
│   ├── pages/             # Route components
│   │   ├── IssueCertificate.tsx
│   │   ├── VerifyCertificate.tsx
│   │   └── NotFound.tsx
│   ├── services/          # External service integrations
│   │   └── web3.ts        # Web3.js service functions
│   ├── types/             # TypeScript type definitions
│   │   └── web3.ts        # Web3-related types
│   ├── lib/               # Utility functions
│   │   └── utils.ts       # General utilities
│   ├── App.tsx            # Main application component
│   └── main.tsx           # Application entry point
├── package.json
├── vite.config.ts
├── tailwind.config.ts
└── README.md
```

### Smart Contract Integration

The platform integrates with a Solidity smart contract that provides:

- **Certificate Storage**: Secure storage of certificate data on blockchain
- **Hash Verification**: Efficient lookup and verification of certificate hashes
- **Event Logging**: Certificate issuance events for transparency


**Key Functions**:
- `issueCertificate(hash, recipientName, courseName, issueDate, issuerName)`: Issues new certificates
- `verifyCertificate(hash)`: Returns certificate details if valid
- `certificateHashes(hash)`: Checks hash existence

## 🛠️ Tech Stack

### Frontend Framework
- **React 18** - Modern React with concurrent features
- **TypeScript** - Type-safe JavaScript development
- **Vite** - Fast build tool and development server

### UI & Styling
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Modern component library
- **Radix UI** - Accessible UI primitives
- **Lucide React** - Beautiful icon library

### Blockchain Integration
- **Web3.js 4.16.0** - Ethereum JavaScript API
- **MetaMask Integration** - Browser wallet connectivity
- **Smart Contract ABI** - Direct blockchain interaction

### Form & Data Management
- **React Hook Form** - Performant form handling
- **Zod** - Schema validation
- **TanStack Query** - Data fetching and caching
- **date-fns** - Date manipulation utilities

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Blockchain Network Configuration
VITE_CONTRACT_ADDRESS=0000000000000000000000000
VITE_NETWORK_ID=1  # Ethereum Mainnet
```

### Build Configuration

The project uses Vite for building. Key configuration files:

- `vite.config.ts` - Vite configuration
- `tailwind.config.ts` - Tailwind CSS configuration
- `tsconfig.json` - TypeScript configuration

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Deploy to Hosting Platforms

The built files in `dist/` can be deployed to:
- **Vercel**
- **Netlify**
