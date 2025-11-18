"use client";
import { useEffect, Suspense } from "react";
import { verifyPayment, verifyPaymentPhonePay } from "@/services/payment";
import { useSearchParams, useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";

const VerifyPayment: React.FC = () => {
  const router = useRouter();
  const { toast } = useToast();

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PaymentVerificationContent router={router} toast={toast} />
    </Suspense>
  );
};

const PaymentVerificationContent: React.FC<{ router: any; toast: any }> = ({
  router,
  toast,
}) => {
  const searchParams = useSearchParams();
  const order_id = searchParams.get("order_id");
  let checkInterval: any;
  useEffect(() => {
    let checkInterval: NodeJS.Timeout | null = null;
    let timeout: NodeJS.Timeout | null = null;
    const maxDuration = 200000;

    const verifyPayment = async () => {
      try {
        const result = await verifyPaymentPhonePay(order_id);
        if (result?.status === "success") {
          clearInterval(checkInterval!);
          clearTimeout(timeout!);
          router.push("/dashboard");
          toast({
            variant: "success",
            description: "Payment Successful",
          });
        } else if (result?.status === "error") {
          toast({
            variant: "destructive",
            description: "Payment verification failed, retrying...",
          });
        }
      } catch (error) {
        console.error("Verification error:", error);
        router.push("/dashboard");
        toast({
          variant: "destructive",
          description: "Payment failed",
        });
      }
    };

    if (order_id) {
      checkInterval = setInterval(() => {
        verifyPayment();
      }, 1000);

      timeout = setTimeout(() => {
        clearInterval(checkInterval!);
        toast({
          variant: "destructive",
          description: "Payment verification timed out",
        });
        router.push("/dashboard");
      }, maxDuration);
    }

    return () => {
      if (checkInterval) clearInterval(checkInterval);
      if (timeout) clearTimeout(timeout);
    };
  }, [order_id, router]);

  return <div>Verifying Payment...</div>;
};

export default VerifyPayment;
