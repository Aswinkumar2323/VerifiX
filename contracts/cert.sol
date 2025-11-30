// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract BlockchainCertificate {
    struct Certificate {
        string recipientName;
        string courseName;
        string issueDate;
        string issuerName;
        bool exists;
    }

    mapping(string => Certificate) public certificates;
    mapping(string => bool) public certificateHashes;
    address public owner;

    event CertificateIssued(
        string indexed certificateHash, 
        string recipientName, 
        string courseName
    );

    modifier onlyOwner() {
        require(msg.sender == owner, "Only contract owner can issue certificates");
        _;
    }

    constructor() {
        owner = msg.sender;
    }
    
    function issueCertificate(
        string memory certificateHash,
        string memory recipientName,
        string memory courseName,
        string memory issueDate,
        string memory issuerName
    ) public {
        require(!certificateHashes[certificateHash], "Certificate already exists");
        
        certificates[certificateHash] = Certificate({
            recipientName: recipientName,
            courseName: courseName,
            issueDate: issueDate,
            issuerName: issuerName,
            exists: true
        });
        
        certificateHashes[certificateHash] = true;
        
        emit CertificateIssued(certificateHash, recipientName, courseName);
    }
    
    function verifyCertificate(string memory certificateHash) 
        public 
        view 
        returns (bool exists, string memory recipientName, string memory courseName, string memory issueDate, string memory issuerName) 
    {
        Certificate memory cert = certificates[certificateHash];
        return (
            cert.exists, 
            cert.recipientName, 
            cert.courseName, 
            cert.issueDate, 
            cert.issuerName
        );
    }

    function transferOwnership(address newOwner) public {
        require(msg.sender == owner, "Only owner can transfer ownership");
        require(newOwner != address(0), "Invalid new owner address");
        owner = newOwner;
    }
}