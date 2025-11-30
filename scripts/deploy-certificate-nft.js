const hre = require("hardhat");

async function main() {
    console.log("Deploying CertificateNFT contract...");

    // Get the contract factory
    const CertificateNFT = await hre.ethers.getContractFactory("CertificateNFT");

    // Deploy the contract
    const certificate = await CertificateNFT.deploy();

    // Wait for deployment to finish
    await certificate.waitForDeployment();

    const contractAddress = await certificate.getAddress();

    console.log("CertificateNFT deployed to:", contractAddress);
    console.log("Next steps:");
    console.log("1. Update contract address in verichain-certificates-main/src/services/web3.ts");
    console.log("2. Update the contract ABI in the same file");
    console.log("3. Verify the contract on block explorer (optional):");
    console.log(`   npx hardhat verify --network <network-name> ${contractAddress}`);
    console.log("To verify on Etherscan/PolygonScan:");
    console.log(`   npx hardhat verify --network ${hre.network.name} ${contractAddress}`);
}

// Execute deployment
main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
