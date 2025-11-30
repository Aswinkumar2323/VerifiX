import WalletConnectProvider from "@walletconnect/web3-provider";
import Web3 from "web3";   

export async function connectWalletConnect(){
   const provider = new WalletConnectProvider({
    rpc: {
        11155111: "https://sepolia.infura.io/v3/710098ded2584244a378645b42b6bbbc",
    },
    chainId: 11155111,  
});  
await provider.enable();

const web3 = new Web3(provider as any);

const accounts = await web3.eth.getAccounts();  

return {
    account: accounts[0],
    web3,
    provider,
};
}       