"use client";
import { useEffect, Suspense } from "react";
import { verifyPayment } from "@/services/payment";
import { useSearchParams, useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
import { RippleLoader } from "@/svg";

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

  useEffect(() => {
    if (order_id) {
      verifyPayment(order_id)
        .then((result) => {
          if (result?.status === "success") {
            router.push("/dashboard");
            toast({
              variant: "success",
              description: "Payment Successful",
            });
          } else {
            toast({
              variant: "destructive",
              description: "Payment verification failed",
            });
            router.push("/dashboard/workspacepreferences");
          }
        })
        .catch((error) => {
          console.error("Verification error:", error);
          router.push("/dashboard/workspacepreferences");
          toast({
            variant: "destructive",
            description: "Payment failed",
          });
        });
    }
  }, [order_id, router, toast]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <RippleLoader />
      <div className="mt-4 text-lg font-medium text-gray-700">Verifying Payment...</div>
    </div>
  );
};

export default VerifyPayment;
