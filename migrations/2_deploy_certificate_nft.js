const CertificateNFT = artifacts.require("CertificateNFT");

module.exports = async function (deployer, network, accounts) {
    console.log("Deploying CertificateNFT contract...");
    console.log("Network:", network);
    console.log("Deployer account:", accounts[0]);

    // Deploy the contract
    await deployer.deploy(CertificateNFT);

    // Get the deployed instance
    const instance = await CertificateNFT.deployed();

    console.log("CertificateNFT deployed to:", instance.address);
    console.log("Next steps:");
    console.log("1. Update contract address in verichain-certificates-main/src/services/web3.ts");
    console.log("   Current address to replace: 0xFb7654010e05618Af1706C942225ae13c9fbF6Fc");
    console.log("   New address:", instance.address);
    console.log("2. Update the contract ABI in the same file");
    console.log("3. The ABI is available in: contracts/CertificateNFT.abi.json");
    console.log("Contract owner:", accounts[0]);
    console.log("Only this address can use issueCertificateToAddress()");
};
