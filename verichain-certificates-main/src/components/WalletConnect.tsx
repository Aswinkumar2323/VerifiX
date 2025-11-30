import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Wallet, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useWeb3 } from "@/contexts/Web3Context";
import { useState } from "react";

const WalletConnect = () => {
  const { isConnected, account, isInitializing, error, connectWallet, connectWithWalletConnect, disconnectWallet } = useWeb3();
  const [showModal, setShowModal] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  const handleMetaMaskConnect = async () => {
    setIsConnecting(true);
    const result = await connectWallet();
    setIsConnecting(false);
    setShowModal(false);

    if (result.success) {
      toast.success("Wallet Connected", {
        description: "Successfully connected with MetaMask",
      });
    } else {
      toast.error("Connection Failed", {
        description: result.error || "Failed to connect wallet",
      });
    }
  };

  const handleWalletConnectConnect = async () => {
    setIsConnecting(true);
    try {
      const result = await connectWithWalletConnect();
      setIsConnecting(false);
      setShowModal(false);

      if (result.success) {
        toast.success("Wallet Connected", {
          description: "Successfully connected with WalletConnect",
        });
      } else {
        toast.error("Connection Failed", {
          description: result.error || "Failed to connect with WalletConnect",
        });
      }
    } catch (error: any) {
      setIsConnecting(false);
      setShowModal(false);
      toast.error("Connection Failed", {
        description: error.message || "Failed to connect with WalletConnect",
      });
    }
  };

  const handleDisconnectWallet = () => {
    disconnectWallet();
    toast.info("Wallet Disconnected");
  };

  const handleOpenModal = () => {
    setShowModal(true);
  };

  return (
    <>
      <div className="glass-card p-6 rounded-2xl animate-slide-up space-y-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Wallet className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-xl font-semibold">Wallet Connection</h2>
        </div>

        {isInitializing ? (
          <Button
            disabled
            className="w-full bg-primary/50 text-primary-foreground py-6 rounded-xl font-semibold"
          >
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Initializing...
          </Button>
        ) : !isConnected ? (
          <Button
            onClick={handleOpenModal}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/30"
          >
            <Wallet className="w-5 h-5 mr-2" />
            Connect Wallet
          </Button>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl border border-border/50">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-success/20 rounded-full">
                  <Check className="w-3 h-3 text-success" />
                </div>
                <span className="text-sm text-muted-foreground">Connected</span>
              </div>
              <span className="text-xs font-mono text-foreground">
                {account ? `${account.slice(0, 6)}...${account.slice(-4)}` : ''}
              </span>
            </div>
            <Button
              variant="outline"
              onClick={handleDisconnectWallet}
              className="w-full border-border/50 hover:bg-muted/50"
            >
              Disconnect
            </Button>
          </div>
        )}

        {error && (
          <div className="text-sm text-destructive text-center mt-2">
            {error}
          </div>
        )}
      </div>

      {/* Wallet Selection Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="sm:max-w-md glass-card border-border/50">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Choose Wallet</DialogTitle>
            <DialogDescription>
              Select your preferred wallet to connect
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 mt-4">
            {/* MetaMask Option */}
            <Button
              onClick={handleMetaMaskConnect}
              disabled={isConnecting}
              variant="outline"
              className="w-full h-auto p-5 border-2 border-[#F6851B]/20 hover:border-[#F6851B] hover:bg-[#F6851B]/5 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-[#F6851B]/20 group"
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-4">
                  {/* MetaMask Logo SVG */}
                  <div className="w-12 h-12 flex items-center justify-center">
                    <svg viewBox="0 0 318.6 318.6" className="w-full h-full">
                      <polygon fill="#E2761B" stroke="#E2761B" points="274.1,35.5 174.6,109.4 193,65.8" />
                      <g>
                        <polygon fill="#E4761B" stroke="#E4761B" points="44.4,35.5 143.1,110.1 125.6,65.8" />
                        <polygon fill="#E4761B" stroke="#E4761B" points="238.3,206.8 211.8,247.4 268.5,263 284.8,207.7" />
                        <polygon fill="#E4761B" stroke="#E4761B" points="33.9,207.7 50.1,263 106.8,247.4 80.3,206.8" />
                        <polygon fill="#E4761B" stroke="#E4761B" points="103.6,138.2 87.8,162.1 144.1,164.6 142.1,104.1" />
                        <polygon fill="#E4761B" stroke="#E4761B" points="214.9,138.2 175.9,103.4 174.6,164.6 230.8,162.1" />
                        <polygon fill="#E4761B" stroke="#E4761B" points="106.8,247.4 140.6,230.9 111.4,208.1" />
                        <polygon fill="#E4761B" stroke="#E4761B" points="177.9,230.9 211.8,247.4 207.1,208.1" />
                      </g>
                      <g>
                        <polygon fill="#D7C1B3" stroke="#D7C1B3" points="211.8,247.4 177.9,230.9 180.6,253 180.3,262.3" />
                        <polygon fill="#D7C1B3" stroke="#D7C1B3" points="106.8,247.4 138.3,262.3 138.1,253 140.6,230.9" />
                      </g>
                      <polygon fill="#233447" stroke="#233447" points="138.8,193.5 110.6,185.2 130.5,176.1" />
                      <polygon fill="#233447" stroke="#233447" points="179.7,193.5 188,176.1 208,185.2" />
                      <g>
                        <polygon fill="#CD6116" stroke="#CD6116" points="106.8,247.4 111.6,206.8 80.3,207.7" />
                        <polygon fill="#CD6116" stroke="#CD6116" points="207,206.8 211.8,247.4 238.3,207.7" />
                        <polygon fill="#CD6116" stroke="#CD6116" points="230.8,162.1 174.6,164.6 179.8,193.5 188.1,176.1 208.1,185.2" />
                        <polygon fill="#CD6116" stroke="#CD6116" points="110.6,185.2 130.6,176.1 138.8,193.5 144.1,164.6 87.8,162.1" />
                      </g>
                      <g>
                        <polygon fill="#E4751F" stroke="#E4751F" points="87.8,162.1 111.4,208.1 110.6,185.2" />
                        <polygon fill="#E4751F" stroke="#E4751F" points="208.1,185.2 207.1,208.1 230.8,162.1" />
                        <polygon fill="#E4751F" stroke="#E4751F" points="144.1,164.6 138.8,193.5 145.4,227.6 146.9,182.7" />
                        <polygon fill="#E4751F" stroke="#E4751F" points="174.6,164.6 171.9,182.6 173.1,227.6 179.8,193.5" />
                      </g>
                      <polygon fill="#F6851B" stroke="#F6851B" points="179.8,193.5 173.1,227.6 177.9,230.9 207.1,208.1 208.1,185.2" />
                      <polygon fill="#F6851B" stroke="#F6851B" points="110.6,185.2 111.4,208.1 140.6,230.9 145.4,227.6 138.8,193.5" />
                      <polygon fill="#C0AD9E" stroke="#C0AD9E" points="180.3,262.3 180.6,253 178.1,250.8 140.4,250.8 138.1,253 138.3,262.3 106.8,247.4 117.8,256.4 140.1,271.9 178.4,271.9 200.8,256.4 211.8,247.4" />
                      <polygon fill="#161616" stroke="#161616" points="177.9,230.9 173.1,227.6 145.4,227.6 140.6,230.9 138.1,253 140.4,250.8 178.1,250.8 180.6,253" />
                      <g>
                        <polygon fill="#763D16" stroke="#763D16" points="278.3,114.2 286.8,73.4 274.1,35.5 177.9,106.9 214.9,138.2 267.2,153.5 278.8,140 273.8,136.4 281.8,129.1 275.6,124.3 283.6,118.2" />
                        <polygon fill="#763D16" stroke="#763D16" points="31.8,73.4 40.3,114.2 34.9,118.2 42.9,124.3 36.8,129.1 44.8,136.4 39.8,140 51.3,153.5 103.6,138.2 140.6,106.9 44.4,35.5" />
                      </g>
                      <polygon fill="#F6851B" stroke="#F6851B" points="267.2,153.5 214.9,138.2 230.8,162.1 207.1,208.1 238.3,207.7 284.8,207.7" />
                      <polygon fill="#F6851B" stroke="#F6851B" points="103.6,138.2 51.3,153.5 33.9,207.7 80.3,207.7 111.4,208.1 87.8,162.1" />
                      <polygon fill="#F6851B" stroke="#F6851B" points="174.6,164.6 177.9,106.9 193.1,65.8 125.6,65.8 140.6,106.9 144.1,164.6 145.3,182.8 145.4,227.6 173.1,227.6 173.3,182.8" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-base text-foreground group-hover:text-[#F6851B] transition-colors">MetaMask</p>
                    <p className="text-xs text-muted-foreground">Browser Extension</p>
                  </div>
                </div>
                {isConnecting && <Loader2 className="w-5 h-5 animate-spin text-[#F6851B]" />}
              </div>
            </Button>

            {/* WalletConnect Option */}
            <Button
              onClick={handleWalletConnectConnect}
              disabled={isConnecting}
              variant="outline"
              className="w-full h-auto p-5 border-2 border-[#3B99FC]/20 hover:border-[#3B99FC] hover:bg-[#3B99FC]/5 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-[#3B99FC]/20 group"
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-4">
                  {/* WalletConnect Logo SVG */}
                  <div className="w-12 h-12 flex items-center justify-center">
                    <svg viewBox="0 0 300 185" className="w-full h-full">
                      <path
                        d="M61.439 36.256c48.91-47.888 128.212-47.888 177.123 0l5.886 5.764a6.041 6.041 0 0 1 0 8.67l-20.136 19.716a3.179 3.179 0 0 1-4.428 0l-8.101-7.931c-34.122-33.408-89.444-33.408-123.566 0l-8.675 8.494a3.179 3.179 0 0 1-4.428 0L54.978 51.253a6.041 6.041 0 0 1 0-8.67l6.461-6.327ZM280.206 77.03l17.922 17.547a6.041 6.041 0 0 1 0 8.67l-80.81 79.122c-2.446 2.394-6.41 2.394-8.856 0l-57.354-56.155a1.59 1.59 0 0 0-2.214 0L91.54 182.37c-2.446 2.394-6.411 2.394-8.857 0L1.872 103.247a6.041 6.041 0 0 1 0-8.671l17.922-17.547c2.445-2.394 6.41-2.394 8.856 0l57.355 56.155a1.59 1.59 0 0 0 2.214 0L145.57 77.03c2.446-2.394 6.41-2.395 8.856 0l57.355 56.155a1.59 1.59 0 0 0 2.214 0L271.35 77.03c2.446-2.394 6.41-2.394 8.856 0Z"
                        fill="#3B99FC"
                      />
                    </svg>
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-base text-foreground group-hover:text-[#3B99FC] transition-colors">WalletConnect</p>
                    <p className="text-xs text-muted-foreground">Mobile & Desktop Wallets</p>
                  </div>
                </div>
                {isConnecting && <Loader2 className="w-5 h-5 animate-spin text-[#3B99FC]" />}
              </div>
            </Button>
          </div>

          <p className="text-xs text-muted-foreground text-center mt-4">
            By connecting a wallet, you agree to our Terms of Service
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default WalletConnect;
