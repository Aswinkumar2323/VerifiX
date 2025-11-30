import Web3 from 'web3';

// TODO: Update this address after deploying the NFT contract
export const contractAddress = '0xc28A4558785792E4E2BCA19038Ee2EE58D4D011E';

// Updated ABI for CertificateNFT contract (includes ERC-721 functions)
export const contractABI = [
    {
        "inputs": [],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "sender",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            }
        ],
        "name": "ERC721IncorrectOwner",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "operator",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "ERC721InsufficientApproval",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "approver",
                "type": "address"
            }
        ],
        "name": "ERC721InvalidApprover",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "operator",
                "type": "address"
            }
        ],
        "name": "ERC721InvalidOperator",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            }
        ],
        "name": "ERC721InvalidOwner",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "receiver",
                "type": "address"
            }
        ],
        "name": "ERC721InvalidReceiver",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "sender",
                "type": "address"
            }
        ],
        "name": "ERC721InvalidSender",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "ERC721NonexistentToken",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            }
        ],
        "name": "OwnableInvalidOwner",
        "type": "error"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "account",
                "type": "address"
            }
        ],
        "name": "OwnableUnauthorizedAccount",
        "type": "error"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "approved",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "Approval",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "operator",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "bool",
                "name": "approved",
                "type": "bool"
            }
        ],
        "name": "ApprovalForAll",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "string",
                "name": "certificateHash",
                "type": "string"
            },
            {
                "indexed": false,
                "internalType": "string",
                "name": "recipientName",
                "type": "string"
            },
            {
                "indexed": false,
                "internalType": "string",
                "name": "courseName",
                "type": "string"
            },
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "recipient",
                "type": "address"
            }
        ],
        "name": "CertificateIssued",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "previousOwner",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "OwnershipTransferred",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "Transfer",
        "type": "event"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "approve",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            }
        ],
        "name": "balanceOf",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "name": "certificateHashes",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "certificates",
        "outputs": [
            {
                "internalType": "string",
                "name": "recipientName",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "courseName",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "issueDate",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "issuerName",
                "type": "string"
            },
            {
                "internalType": "bool",
                "name": "exists",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "getApproved",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "getCertificateByTokenId",
        "outputs": [
            {
                "internalType": "string",
                "name": "recipientName",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "courseName",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "issueDate",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "issuerName",
                "type": "string"
            },
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "string",
                "name": "certificateHash",
                "type": "string"
            }
        ],
        "name": "getCertificateOwner",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            }
        ],
        "name": "getCertificatesByOwner",
        "outputs": [
            {
                "internalType": "uint256[]",
                "name": "",
                "type": "uint256[]"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "string",
                "name": "certificateHash",
                "type": "string"
            }
        ],
        "name": "getTokenIdByHash",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "name": "hashToTokenId",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "owner",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "operator",
                "type": "address"
            }
        ],
        "name": "isApprovedForAll",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "string",
                "name": "certificateHash",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "recipientName",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "courseName",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "issueDate",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "issuerName",
                "type": "string"
            }
        ],
        "name": "issueCertificate",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "string",
                "name": "certificateHash",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "recipientName",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "courseName",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "issueDate",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "issuerName",
                "type": "string"
            },
            {
                "internalType": "address",
                "name": "recipientAddress",
                "type": "address"
            }
        ],
        "name": "issueCertificateToAddress",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "name",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "owner",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "ownerOf",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "renounceOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "safeTransferFrom",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            },
            {
                "internalType": "bytes",
                "name": "data",
                "type": "bytes"
            }
        ],
        "name": "safeTransferFrom",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "operator",
                "type": "address"
            },
            {
                "internalType": "bool",
                "name": "approved",
                "type": "bool"
            }
        ],
        "name": "setApprovalForAll",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "string",
                "name": "baseURI",
                "type": "string"
            }
        ],
        "name": "setBaseURI",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "bytes4",
                "name": "interfaceId",
                "type": "bytes4"
            }
        ],
        "name": "supportsInterface",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "symbol",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "tokenURI",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "totalSupply",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "from",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "to",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "tokenId",
                "type": "uint256"
            }
        ],
        "name": "transferFrom",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "newOwner",
                "type": "address"
            }
        ],
        "name": "transferOwnership",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "string",
                "name": "certificateHash",
                "type": "string"
            }
        ],
        "name": "verifyCertificate",
        "outputs": [
            {
                "internalType": "bool",
                "name": "exists",
                "type": "bool"
            },
            {
                "internalType": "string",
                "name": "recipientName",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "courseName",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "issueDate",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "issuerName",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];

let web3: Web3 | null = null;
let contract: any = null;
let account: string | null = null;

export const initializeWeb3 = async (): Promise<boolean> => {
    if (typeof window !== 'undefined' && (window as any).ethereum) {
        try {
            web3 = new Web3((window as any).ethereum);
            contract = new web3.eth.Contract(contractABI, contractAddress);
            return true;
        } catch (error) {
            console.error('Failed to initialize Web3:', error);
            return false;
        }
    }
    return false;
};

export const connectWallet = async (): Promise<{ success: boolean; address?: string; error?: string }> => {
    if (!web3) {
        const initialized = await initializeWeb3();
        if (!initialized) {
            return { success: false, error: 'Web3 not available. Please install MetaMask.' };
        }
    }

    try {
        const accounts = await (window as any).ethereum.request({ method: 'eth_requestAccounts' });
        account = accounts[0];
        return { success: true, address: account };
    } catch (error: any) {
        console.error('Wallet connection failed:', error);
        return { success: false, error: error.message || 'Failed to connect wallet' };
    }
};

export const disconnectWallet = (): void => {
    account = null;
};

export const getWeb3Instance = (): Web3 | null => web3;

export const getContractInstance = (): any => contract;

export const getConnectedAccount = (): string | null => account;

export const generateCertificateHash = (certificateData: {
    recipientName: string;
    courseName: string;
    issueDate: string;
    issuerName: string;
}): string => {
    if (!web3) {
        throw new Error('Web3 not initialized');
    }

    const dataString = JSON.stringify(certificateData);
    return web3.utils.keccak256(dataString);
};

export const issueCertificate = async (certificateData: {
    recipientName: string;
    courseName: string;
    issueDate: string;
    issuerName: string;
}): Promise<{ success: boolean; hash?: string; txHash?: string; tokenId?: number; error?: string }> => {
    if (!contract || !account) {
        return { success: false, error: 'Wallet not connected' };
    }

    try {
        const hash = generateCertificateHash(certificateData);

        const tx = await contract.methods.issueCertificate(
            hash,
            certificateData.recipientName,
            certificateData.courseName,
            certificateData.issueDate,
            certificateData.issuerName
        ).send({ from: account });

        // Extract token ID from event logs
        let tokenId: number | undefined;
        if (tx.events && tx.events.CertificateIssued) {
            tokenId = parseInt(tx.events.CertificateIssued.returnValues.tokenId);
        }

        return {
            success: true,
            hash,
            txHash: tx.transactionHash,
            tokenId
        };
    } catch (error: any) {
        console.error('Certificate issuance failed:', error);
        return { success: false, error: error.message || 'Failed to issue certificate' };
    }
};

export const verifyCertificate = async (certificateHash: string): Promise<{
    success: boolean;
    exists: boolean;
    certificate?: {
        recipientName: string;
        courseName: string;
        issueDate: string;
        issuerName: string;
    };
    error?: string;
}> => {
    if (!contract) {
        return { success: false, error: 'Contract not initialized', exists: false };
    }

    try {
        const result = await contract.methods.verifyCertificate(certificateHash).call();

        return {
            success: true,
            exists: result.exists,
            certificate: result.exists ? {
                recipientName: result.recipientName,
                courseName: result.courseName,
                issueDate: result.issueDate,
                issuerName: result.issuerName,
            } : undefined
        };
    } catch (error: any) {
        console.error('Certificate verification failed:', error);
        return { success: false, error: error.message || 'Failed to verify certificate', exists: false };
    }
};

// ========== NEW NFT-SPECIFIC FUNCTIONS ==========

/**
 * Get the NFT token ID for a certificate hash
 */
export const getTokenIdByHash = async (certificateHash: string): Promise<{
    success: boolean;
    tokenId?: number;
    error?: string;
}> => {
    if (!contract) {
        return { success: false, error: 'Contract not initialized' };
    }

    try {
        const tokenId = await contract.methods.getTokenIdByHash(certificateHash).call();
        return { success: true, tokenId: parseInt(tokenId) };
    } catch (error: any) {
        console.error('Failed to get token ID:', error);
        return { success: false, error: error.message || 'Failed to get token ID' };
    }
};

/**
 * Get certificate details by NFT token ID
 */
export const getCertificateByTokenId = async (tokenId: number): Promise<{
    success: boolean;
    certificate?: {
        recipientName: string;
        courseName: string;
        issueDate: string;
        issuerName: string;
        owner: string;
    };
    error?: string;
}> => {
    if (!contract) {
        return { success: false, error: 'Contract not initialized' };
    }

    try {
        const result = await contract.methods.getCertificateByTokenId(tokenId).call();
        return {
            success: true,
            certificate: {
                recipientName: result.recipientName,
                courseName: result.courseName,
                issueDate: result.issueDate,
                issuerName: result.issuerName,
                owner: result.owner,
            }
        };
    } catch (error: any) {
        console.error('Failed to get certificate by token ID:', error);
        return { success: false, error: error.message || 'Failed to get certificate' };
    }
};

/**
 * Get the current owner of a certificate NFT
 */
export const getCertificateOwner = async (certificateHash: string): Promise<{
    success: boolean;
    owner?: string;
    error?: string;
}> => {
    if (!contract) {
        return { success: false, error: 'Contract not initialized' };
    }

    try {
        const owner = await contract.methods.getCertificateOwner(certificateHash).call();
        return { success: true, owner };
    } catch (error: any) {
        console.error('Failed to get certificate owner:', error);
        return { success: false, error: error.message || 'Failed to get owner' };
    }
};

/**
 * Get all certificate NFTs owned by an address
 */
export const getCertificatesByOwner = async (ownerAddress: string): Promise<{
    success: boolean;
    tokenIds?: number[];
    error?: string;
}> => {
    if (!contract) {
        return { success: false, error: 'Contract not initialized' };
    }

    try {
        const tokenIds = await contract.methods.getCertificatesByOwner(ownerAddress).call();
        return {
            success: true,
            tokenIds: tokenIds.map((id: any) => parseInt(id))
        };
    } catch (error: any) {
        console.error('Failed to get certificates by owner:', error);
        return { success: false, error: error.message || 'Failed to get certificates' };
    }
};

/**
 * Get the total number of certificates issued
 */
export const getTotalSupply = async (): Promise<{
    success: boolean;
    total?: number;
    error?: string;
}> => {
    if (!contract) {
        return { success: false, error: 'Contract not initialized' };
    }

    try {
        const total = await contract.methods.totalSupply().call();
        return { success: true, total: parseInt(total) };
    } catch (error: any) {
        console.error('Failed to get total supply:', error);
        return { success: false, error: error.message || 'Failed to get total supply' };
    }
};

/**
 * Get NFT balance for an address
 */
export const getNFTBalance = async (ownerAddress: string): Promise<{
    success: boolean;
    balance?: number;
    error?: string;
}> => {
    if (!contract) {
        return { success: false, error: 'Contract not initialized' };
    }

    try {
        const balance = await contract.methods.balanceOf(ownerAddress).call();
        return { success: true, balance: parseInt(balance) };
    } catch (error: any) {
        console.error('Failed to get NFT balance:', error);
        return { success: false, error: error.message || 'Failed to get balance' };
    }
};
