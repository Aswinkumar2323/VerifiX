import Navigation from "@/components/Navigation";
import VerificationPanel from "@/components/VerificationPanel";

const VerifyCertificate = () => {
  return (
    <div className="min-h-screen relative">
      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="flex flex-col items-center space-y-8">
          <div className="text-center space-y-4 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
            VerifiX
            </h1>
            <p className="text-muted-foreground max-w-md mx-auto">
              Verify the authenticity of blockchain certificates
            </p>
          </div>

          <Navigation />

          <div className="w-full max-w-2xl">
            <VerificationPanel />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyCertificate;
