// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

contract CertificateNFT is ERC721, Ownable {
    using Strings for uint256;

    struct Certificate {
        string recipientName;
        string courseName;
        string issueDate;
        string issuerName;
        bool exists;
    }

    // Mapping from certificate hash to token ID
    mapping(string => uint256) public hashToTokenId;
    
    // Mapping from token ID to certificate data
    mapping(uint256 => Certificate) public certificates;
    
    // Mapping to check if hash exists (for backward compatibility)
    mapping(string => bool) public certificateHashes;
    
    // Counter for token IDs
    uint256 private _tokenIdCounter;
    
    // Base URI for metadata
    string private _baseTokenURI;

    event CertificateIssued(
        string indexed certificateHash,
        string recipientName,
        string courseName,
        uint256 indexed tokenId,
        address indexed recipient
    );

    constructor() ERC721("Certificate NFT", "CERT") Ownable(msg.sender) {
        _tokenIdCounter = 0;
    }

    /**
     * @dev Issues a new certificate as an NFT
     * @param certificateHash The unique hash of the certificate
     * @param recipientName Name of the certificate recipient
     * @param courseName Name of the course
     * @param issueDate Date of issuance
     * @param issuerName Name of the issuer
     * 
     * Note: This function maintains the same signature as the original contract
     * but now mints an NFT to msg.sender. For issuing to specific addresses,
     * use issueCertificateToAddress instead.
     */
    function issueCertificate(
        string memory certificateHash,
        string memory recipientName,
        string memory courseName,
        string memory issueDate,
        string memory issuerName
    ) public {
        // Issue the certificate to the transaction sender
        _issueCertificateInternal(
            certificateHash,
            recipientName,
            courseName,
            issueDate,
            issuerName,
            msg.sender
        );
    }

    /**
     * @dev Issues a new certificate as an NFT to a specific address
     * @param certificateHash The unique hash of the certificate
     * @param recipientName Name of the certificate recipient
     * @param courseName Name of the course
     * @param issueDate Date of issuance
     * @param issuerName Name of the issuer
     * @param recipientAddress Address to receive the NFT
     */
    function issueCertificateToAddress(
        string memory certificateHash,
        string memory recipientName,
        string memory courseName,
        string memory issueDate,
        string memory issuerName,
        address recipientAddress
    ) public onlyOwner {
        require(recipientAddress != address(0), "Invalid recipient address");
        
        _issueCertificateInternal(
            certificateHash,
            recipientName,
            courseName,
            issueDate,
            issuerName,
            recipientAddress
        );
    }

    /**
     * @dev Internal function to issue certificate
     */
    function _issueCertificateInternal(
        string memory certificateHash,
        string memory recipientName,
        string memory courseName,
        string memory issueDate,
        string memory issuerName,
        address recipient
    ) private {
        require(!certificateHashes[certificateHash], "Certificate already exists");
        require(bytes(certificateHash).length > 0, "Certificate hash cannot be empty");
        
        // Increment token ID
        _tokenIdCounter++;
        uint256 newTokenId = _tokenIdCounter;
        
        // Mint NFT to recipient
        _safeMint(recipient, newTokenId);
        
        // Store certificate data
        certificates[newTokenId] = Certificate({
            recipientName: recipientName,
            courseName: courseName,
            issueDate: issueDate,
            issuerName: issuerName,
            exists: true
        });
        
        // Map hash to token ID
        hashToTokenId[certificateHash] = newTokenId;
        certificateHashes[certificateHash] = true;
        
        emit CertificateIssued(certificateHash, recipientName, courseName, newTokenId, recipient);
    }

    /**
     * @dev Verifies a certificate by its hash (backward compatible)
     * @param certificateHash The certificate hash to verify
     * @return exists Whether the certificate exists
     * @return recipientName Name of the recipient
     * @return courseName Name of the course
     * @return issueDate Date of issuance
     * @return issuerName Name of the issuer
     */
    function verifyCertificate(string memory certificateHash)
        public
        view
        returns (
            bool exists,
            string memory recipientName,
            string memory courseName,
            string memory issueDate,
            string memory issuerName
        )
    {
        uint256 tokenId = hashToTokenId[certificateHash];
        
        if (tokenId == 0 && !certificateHashes[certificateHash]) {
            return (false, "", "", "", "");
        }
        
        Certificate memory cert = certificates[tokenId];
        return (
            cert.exists,
            cert.recipientName,
            cert.courseName,
            cert.issueDate,
            cert.issuerName
        );
    }

    /**
     * @dev Get certificate details by token ID
     * @param tokenId The NFT token ID
     */
    function getCertificateByTokenId(uint256 tokenId)
        public
        view
        returns (
            string memory recipientName,
            string memory courseName,
            string memory issueDate,
            string memory issuerName,
            address owner
        )
    {
        require(_ownerOf(tokenId) != address(0), "Certificate does not exist");
        
        Certificate memory cert = certificates[tokenId];
        return (
            cert.recipientName,
            cert.courseName,
            cert.issueDate,
            cert.issuerName,
            ownerOf(tokenId)
        );
    }

    /**
     * @dev Get the owner of a certificate by its hash
     * @param certificateHash The certificate hash
     */
    function getCertificateOwner(string memory certificateHash) 
        public 
        view 
        returns (address) 
    {
        uint256 tokenId = hashToTokenId[certificateHash];
        require(tokenId != 0, "Certificate does not exist");
        return ownerOf(tokenId);
    }

    /**
     * @dev Get token ID from certificate hash
     * @param certificateHash The certificate hash
     */
    function getTokenIdByHash(string memory certificateHash) 
        public 
        view 
        returns (uint256) 
    {
        return hashToTokenId[certificateHash];
    }

    /**
     * @dev Get all certificates owned by an address
     * @param owner The address to query
     */
    function getCertificatesByOwner(address owner) 
        public 
        view 
        returns (uint256[] memory) 
    {
        uint256 balance = balanceOf(owner);
        uint256[] memory tokenIds = new uint256[](balance);
        uint256 index = 0;
        
        for (uint256 i = 1; i <= _tokenIdCounter && index < balance; i++) {
            if (_ownerOf(i) == owner) {
                tokenIds[index] = i;
                index++;
            }
        }
        
        return tokenIds;
    }

    /**
     * @dev Set base URI for token metadata
     * @param baseURI The base URI
     */
    function setBaseURI(string memory baseURI) public onlyOwner {
        _baseTokenURI = baseURI;
    }

    /**
     * @dev Get base URI
     */
    function _baseURI() internal view virtual override returns (string memory) {
        return _baseTokenURI;
    }

    /**
     * @dev Get token URI for a specific token
     * @param tokenId The token ID
     */
    function tokenURI(uint256 tokenId) 
        public 
        view 
        virtual 
        override 
        returns (string memory) 
    {
        require(_ownerOf(tokenId) != address(0), "Token does not exist");
        
        string memory baseURI = _baseURI();
        return bytes(baseURI).length > 0 
            ? string(abi.encodePacked(baseURI, tokenId.toString(), ".json"))
            : "";
    }

    /**
     * @dev Get total number of certificates issued
     */
    function totalSupply() public view returns (uint256) {
        return _tokenIdCounter;
    }
}
