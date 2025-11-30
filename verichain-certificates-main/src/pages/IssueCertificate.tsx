import Navigation from "@/components/Navigation";
import WalletConnect from "@/components/WalletConnect";
import CertificateForm from "@/components/CertificateForm";

const IssueCertificate = () => {
  return (
    <div className="min-h-screen relative">
      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="flex flex-col items-center space-y-8">
          <div className="text-center space-y-4 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
            VerifiX
            </h1>
            <p className="text-muted-foreground max-w-md mx-auto">
              Issue tamper-proof certificates on the blockchain
            </p>
          </div>

          <Navigation />

          <div className="w-full max-w-2xl space-y-6">
            <WalletConnect />
            <CertificateForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default IssueCertificate;
