const hre = require("hardhat");

async function main() {
  const BlockchainCertificate = await hre.ethers.getContractFactory("BlockchainCertificate");
  const certificate = await BlockchainCertificate.deploy();
  gasLimit: 300000
  
  const deployedContract = await certificate.waitForDeployment();
  
  console.log("BlockchainCertificate deployed to:", await deployedContract.getAddress());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });