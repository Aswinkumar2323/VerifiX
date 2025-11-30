import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, CheckCircle2, XCircle, User, GraduationCap, Calendar, Building, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useWeb3 } from "@/contexts/Web3Context";

interface VerificationResult {
  isValid: boolean;
  recipientName?: string;
  courseName?: string;
  issueDate?: string;
  issuerName?: string;
}

const VerificationPanel = () => {
  const [hash, setHash] = useState("");
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  const { verifyCertificate } = useWeb3();

  const verifyHash = async () => {
    if (!hash.trim()) {
      toast.error("Please enter a certificate hash");
      return;
    }

    setIsVerifying(true);
    setResult(null);

    try {
      const verificationResult = await verifyCertificate(hash.trim());

      if (verificationResult.success) {
        setResult({
          isValid: verificationResult.exists,
          recipientName: verificationResult.certificate?.recipientName,
          courseName: verificationResult.certificate?.courseName,
          issueDate: verificationResult.certificate?.issueDate,
          issuerName: verificationResult.certificate?.issuerName,
        });

        if (verificationResult.exists) {
          toast.success("Certificate Verified", {
            description: "This certificate is valid and authentic",
          });
        } else {
          toast.error("Invalid Certificate", {
            description: "This certificate hash was not found on the blockchain",
          });
        }
      } else {
        setResult({
          isValid: false,
        });
        toast.error("Verification Failed", {
          description: verificationResult.error || "Failed to verify certificate",
        });
      }
    } catch (error: any) {
      setResult({
        isValid: false,
      });
      toast.error("Verification Failed", {
        description: error.message || "An unexpected error occurred",
      });
    } finally {
      setIsVerifying(false);
    }
  };

  const resetVerification = () => {
    setHash("");
    setResult(null);
  };

  return (
    <div className="glass-card p-8 rounded-2xl animate-slide-up space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Shield className="w-5 h-5 text-primary" />
        </div>
        <h2 className="text-xl font-semibold">Verify Certificate</h2>
      </div>

      {!result ? (
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="hash" className="text-sm font-medium">
              Certificate Hash
            </Label>
            <div className="relative">
              <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="hash"
                value={hash}
                onChange={(e) => setHash(e.target.value)}
                placeholder="0x..."
                className="pl-10 py-6 bg-muted/30 border-border/50 rounded-xl focus:ring-2 focus:ring-primary/50 transition-all font-mono text-sm"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Enter the blockchain certificate hash to verify authenticity
            </p>
          </div>

          <Button
            onClick={verifyHash}
            disabled={isVerifying}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/30"
          >
            {isVerifying ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Verifying...
              </>
            ) : (
              <>
                <Shield className="w-5 h-5 mr-2" />
                Verify Certificate
              </>
            )}
          </Button>
        </div>
      ) : result.isValid ? (
        <div className="space-y-6 animate-fade-in">
          <div className="flex items-center justify-center mb-6">
            <div className="p-4 bg-success/20 rounded-full animate-scale-in">
              <CheckCircle2 className="w-12 h-12 text-success" />
            </div>
          </div>

          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold text-success">Valid Certificate</h3>
            <p className="text-muted-foreground">
              This certificate is authentic and verified on the blockchain
            </p>
          </div>

          <div className="glass-card p-6 rounded-xl border border-success/20 space-y-4">
            <div className="flex items-start gap-3">
              <User className="w-4 h-4 text-muted-foreground mt-1" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Recipient</p>
                <p className="font-medium">{result.recipientName}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <GraduationCap className="w-4 h-4 text-muted-foreground mt-1" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Course</p>
                <p className="font-medium">{result.courseName}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-muted-foreground mt-1" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Issue Date</p>
                <p className="font-medium">{result.issueDate}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Building className="w-4 h-4 text-muted-foreground mt-1" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Issuer</p>
                <p className="font-medium">{result.issuerName}</p>
              </div>
            </div>
          </div>

          <Button
            onClick={resetVerification}
            variant="outline"
            className="w-full border-border/50 hover:bg-muted/50 py-6 rounded-xl"
          >
            Verify Another Certificate
          </Button>
        </div>
      ) : (
        <div className="space-y-6 animate-fade-in">
          <div className="flex items-center justify-center mb-6">
            <div className="p-4 bg-destructive/20 rounded-full animate-scale-in">
              <XCircle className="w-12 h-12 text-destructive" />
            </div>
          </div>

          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold text-destructive">Invalid Certificate</h3>
            <p className="text-muted-foreground">
              This certificate hash was not found on the blockchain
            </p>
          </div>

          <div className="glass-card p-6 rounded-xl border border-destructive/20">
            <p className="text-sm text-muted-foreground text-center">
              The certificate hash you entered does not exist in our blockchain records. Please verify
              the hash and try again.
            </p>
          </div>

          <Button
            onClick={resetVerification}
            variant="outline"
            className="w-full border-border/50 hover:bg-muted/50 py-6 rounded-xl"
          >
            Try Again
          </Button>
        </div>
      )}
    </div>
  );
};

export default VerificationPanel;
