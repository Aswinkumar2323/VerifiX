import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { User, GraduationCap, Calendar as CalendarIcon, Building, Copy, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useWeb3 } from "@/contexts/Web3Context";

const certificateSchema = z.object({
  recipientName: z.string().min(2, "Name must be at least 2 characters").max(100),
  courseName: z.string().min(2, "Course name is required").max(200),
  issueDate: z.date({
    required_error: "Issue date is required",
  }),
  issuerName: z.string().min(2, "Issuer name is required").max(100),
});

type CertificateFormData = z.infer<typeof certificateSchema>;

const CertificateForm = () => {
  const [certificateHash, setCertificateHash] = useState("");
  const [transactionHash, setTransactionHash] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isIssuing, setIsIssuing] = useState(false);

  const { isConnected, issueCertificate } = useWeb3();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<CertificateFormData>({
    resolver: zodResolver(certificateSchema),
  });

  const issueDate = watch("issueDate");

  const onSubmit = async (data: CertificateFormData) => {
    if (!isConnected) {
      toast.error("Wallet Not Connected", {
        description: "Please connect your wallet first",
      });
      return;
    }

    setIsIssuing(true);

    try {
      // Format date as string for blockchain
      const formattedDate = format(data.issueDate, "yyyy-MM-dd");

      const certificateData = {
        recipientName: data.recipientName,
        courseName: data.courseName,
        issueDate: formattedDate,
        issuerName: data.issuerName,
      };

      const result = await issueCertificate(certificateData);

      if (result.success && result.hash) {
        setCertificateHash(result.hash);
        setTransactionHash(result.txHash || "");
        setIsSubmitted(true);

        toast.success("Certificate Issued Successfully", {
          description: "Your certificate has been recorded on the blockchain",
        });
      } else {
        toast.error("Issuance Failed", {
          description: result.error || "Failed to issue certificate",
        });
      }
    } catch (error: any) {
      toast.error("Issuance Failed", {
        description: error.message || "An unexpected error occurred",
      });
    } finally {
      setIsIssuing(false);
    }
  };

  const copyHash = () => {
    navigator.clipboard.writeText(certificateHash);
    toast.success("Hash Copied", {
      description: "Certificate hash copied to clipboard",
    });
  };

  const issueAnother = () => {
    setIsSubmitted(false);
    setCertificateHash("");
  };

  if (isSubmitted) {
    return (
      <div className="glass-card p-8 rounded-2xl animate-slide-up space-y-6">
        <div className="flex items-center justify-center mb-6">
          <div className="p-4 bg-success/20 rounded-full animate-scale-in">
            <CheckCircle2 className="w-12 h-12 text-success" />
          </div>
        </div>

        <div className="text-center space-y-2">
          <h3 className="text-2xl font-bold text-success">Certificate Issued!</h3>
          <p className="text-muted-foreground">
            Your certificate has been successfully recorded on the blockchain
          </p>
        </div>

        <div className="glass-card p-6 rounded-xl border border-success/20 space-y-3">
          <Label className="text-sm text-muted-foreground">Certificate Hash</Label>
          <div className="flex items-center gap-2">
            <code className="flex-1 p-3 bg-muted/30 rounded-lg text-xs font-mono text-foreground break-all">
              {certificateHash}
            </code>
            <Button
              size="icon"
              variant="outline"
              onClick={copyHash}
              className="shrink-0 border-border/50 hover:bg-muted/50"
            >
              <Copy className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <Button
          onClick={issueAnother}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 rounded-xl font-semibold"
        >
          Issue Another Certificate
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass-card p-8 rounded-2xl animate-slide-up space-y-6">
      <h2 className="text-xl font-semibold mb-6">Issue New Certificate</h2>

      <div className="space-y-2">
        <Label htmlFor="recipientName" className="text-sm font-medium">
          Recipient Name
        </Label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            id="recipientName"
            {...register("recipientName")}
            placeholder="John Doe"
            className="pl-10 py-6 bg-muted/30 border-border/50 rounded-xl focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
        {errors.recipientName && (
          <p className="text-xs text-destructive">{errors.recipientName.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="courseName" className="text-sm font-medium">
          Course Name
        </Label>
        <div className="relative">
          <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            id="courseName"
            {...register("courseName")}
            placeholder="Web3 Development Bootcamp"
            className="pl-10 py-6 bg-muted/30 border-border/50 rounded-xl focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
        {errors.courseName && (
          <p className="text-xs text-destructive">{errors.courseName.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label className="text-sm font-medium">Issue Date</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-full justify-start text-left font-normal py-6 bg-muted/30 border-border/50 rounded-xl hover:bg-muted/50",
                !issueDate && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {issueDate ? format(issueDate, "PPP") : <span>Pick a date</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0 glass-card border-border/50" align="start">
            <Calendar
              mode="single"
              selected={issueDate}
              onSelect={(date) => setValue("issueDate", date as Date)}
              initialFocus
              className="pointer-events-auto"
            />
          </PopoverContent>
        </Popover>
        {errors.issueDate && (
          <p className="text-xs text-destructive">{errors.issueDate.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="issuerName" className="text-sm font-medium">
          Issuer Name
        </Label>
        <div className="relative">
          <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            id="issuerName"
            {...register("issuerName")}
            placeholder="VerifiX Academy"
            className="pl-10 py-6 bg-muted/30 border-border/50 rounded-xl focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
        {errors.issuerName && (
          <p className="text-xs text-destructive">{errors.issuerName.message}</p>
        )}
      </div>

      <Button
        type="submit"
        disabled={!isConnected || isIssuing}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/30 mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isIssuing ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Issuing Certificate...
          </>
        ) : !isConnected ? (
          "Connect Wallet to Issue Certificate"
        ) : (
          "Issue Certificate"
        )}
      </Button>

      {!isConnected && (
        <p className="text-sm text-muted-foreground text-center mt-2">
          Please connect your wallet to issue certificates
        </p>
      )}
    </form>
  );
};

export default CertificateForm;
