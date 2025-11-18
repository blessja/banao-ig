import React, { useState } from "react";
import { CreditCard, FileText, Send } from "lucide-react";
import Button from "@/components/Button/Button"; // Assuming this custom button component exists
import Selfie from "./Selfie";
import { v4 as uuidv4 } from 'uuid';
import Loader from "./Loader";
import SetupInstructionsComponent from "./SetupInstruction";
import { kycUrlGenerate } from "@/services/interview";
import { useToast } from "@/components/ui/use-toast";

type Props = {
  interviewToken: string;
  name: string;
  email: string;
};

const KycDoc = ({ interviewToken, name, email }: Props) => {
  const [selectedMethod, setSelectedMethod] = useState<"aadhaar" | "pan">(
    "aadhaar"
  );
  const [stage, setStage] = useState<
    "identity" | "selfie" | "start" | "loading"
  >("identity");

  const [isWaiting, setIsWaiting] = useState(false);
  const { toast } = useToast();

  const handleMethodChange = (method: "aadhaar" | "pan") => {
    setSelectedMethod(method);
  };

  //   if (selectedMethod === "aadhaar") {
  //     return idNumber.replace(/\s/g, "").length === 12;
  //   } else {
  //     const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  //     return panRegex.test(idNumber);
  //   }
  // };

  // const handleSendOTP = async () => {
  //   if (!isValidInput()) {
  //     setErrorMessage(
  //       selectedMethod === "aadhaar"
  //         ? "Please enter a valid 12-digit Aadhaar number."
  //         : "Please enter a valid PAN number."
  //     );
  //     return;
  //   }
  //   setErrorMessage("");
  //   setIsWaiting(true);
  //   try {
  //     console.log("Sending OTP for:", selectedMethod, idNumber);
  //     await new Promise((resolve) => setTimeout(resolve, 1500));
  //     setOtpSent(true);
  //     console.log("OTP sent successfully.");
  //   } catch (error) {
  //     console.error("Failed to send OTP:", error);
  //     setErrorMessage("Failed to send OTP. Please try again.");
  //   } finally {
  //     setIsWaiting(false);
  //   }
  // };

  const handleContinue = async () => {
    if (!canContinue) return;

    setIsWaiting(true);
    // Don't set stage to "loading" - keep it as "identity" to show the button spinner instead
    try {
      // Generate unique ID for KYC process
      const uniqueId = uuidv4()
      

      
      // Call KYC URL Generate API
      const kycResponse = await kycUrlGenerate(
        uniqueId,
        interviewToken,
        selectedMethod.toUpperCase() as "AADHAAR" | "PAN",
        `${window.location.origin}/interview?token=${encodeURIComponent(interviewToken)}&name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&unique_id=${encodeURIComponent(uniqueId)}`
      );

      if (kycResponse && kycResponse.data) {
        console.log("KYC URL generated successfully:", kycResponse);
        
        // Store KYC data for later use

        
        // Small delay before redirect to show toast
        setTimeout(() => {
          window.location.href = kycResponse.data.url;
        }, 1000);
      } else {
        throw new Error("Failed to generate KYC URL");
      }
    } catch (error) {
      console.error("Verification failed:", error);
      // Keep stage as "identity" on error to stay on the same screen
      
      toast({
        variant: "destructive",
        description: "Failed to generate KYC verification link. Please try again.",
      });
    } finally {
      setIsWaiting(false);
    }
  };

  const canContinue = selectedMethod === "aadhaar" || selectedMethod === "pan";

  return (
    <div>
      <div>
        {stage === "identity" && (
          <div className="px-5 w-[604px] pt-6 pb-8 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-gray-200 inline-flex flex-col justify-start items-start gap-4 overflow-hidden">
            {" "}
            <div className="self-stretch flex flex-col justify-start items-start gap-6">
              <div className="flex flex-col justify-start items-start gap-1">
                <div className="justify-start text-slate-800 text-xl font-bold  leading-7">
                  Identity verification
                </div>
                <div className="justify-start text-zinc-400 text-sm font-normal  leading-tight">
                  Choose one method to verify your identity.
                </div>
              </div>

              <div className="self-stretch inline-flex justify-start items-center gap-8">
                <div className="flex-1 inline-flex flex-col justify-start items-start gap-2">
                  <div className="justify-start text-slate-800 text-sm font-normal  leading-tight">
                    Verification Method*
                  </div>
                  <div className="self-stretch flex flex-col w-full justify-start  gap-4">
                    {/* PAN Card Option */}
                    {/* <button
                      onClick={() => handleMethodChange("pan")}
                      className={`flex-1 p-4 bg-white rounded-lg shadow-[2px_2px_0px_0px_rgba(27,105,248,0.10)] outline outline-2 outline-offset-[-1px] inline-flex justify-start items-center gap-4 cursor-pointer transition-colors ${
                        selectedMethod === "pan"
                          ? "outline-blue-400"
                          : "outline-zinc-200 hover:outline-blue-200"
                      }`}
                    >
                      <FileText
                        className={`w-6 h-6 ${
                          selectedMethod === "pan"
                            ? "text-blue-500"
                            : "text-gray-400"
                        }`}
                      />
                      <div
                        className={`justify-start text-sm font-normal  leading-tight ${
                          selectedMethod === "pan"
                            ? "text-blue-400"
                            : "text-gray-400"
                        }`}
                      >
                        Pan Card
                      </div>
                    </button> */}
                    {/* Aadhaar Option */}
                    <button
                      onClick={() => handleMethodChange("aadhaar")}
                      className={`flex-1 p-4 bg-white rounded-lg shadow-[2px_2px_0px_0px_rgba(27,105,248,0.10)] outline outline-2 outline-offset-[-1px] inline-flex justify-start items-center gap-4 cursor-pointer transition-colors ${
                        selectedMethod === "aadhaar"
                          ? "outline-blue-400"
                          : "outline-zinc-200 hover:outline-blue-200"
                      }`}
                    >
                      <CreditCard
                        className={`w-6 h-6 ${
                          selectedMethod === "aadhaar"
                            ? "text-blue-500"
                            : "text-gray-400"
                        }`}
                      />
                      <div
                        className={`justify-start text-sm font-normal  leading-tight ${
                          selectedMethod === "aadhaar"
                            ? "text-blue-400"
                            : "text-gray-400"
                        }`}
                      >
                        Aadhaar
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            {/* Consent Checkbox */}
            <div className="self-stretch inline-flex justify-start items-start gap-2.5">
              <p className="flex-1 justify-start text-center text-zinc-500 text-xs font-normal my-3  leading-tight cursor-pointer">
                By clicking “Continue” you’ll be redirected to an external page
                where you’ll need to enter your details for verification.
              </p>
            </div>
            {/* Continue Button */}
            {canContinue ? (
              <div className="relative w-full z-0">
                <div className="relative w-full inline-block group">
                  <Button
                    variant="cubic"
                    type="submit"
                    onClick={handleContinue}
                    disabled={isWaiting}
                    className="relative peer active:bg-[#F8F8F8] py-2.5 active:left-[0.18rem] active:top-[0.18rem] overflow-visible border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white border text-slate-800 disabled:bg-gray-100 disabled:cursor-not-allowed"
                  >
                    <p className="text-sm font-medium font-inter leading-tight">
                      {isWaiting ? (
                        <div className="flex justify-center items-center h-[18px]">
                          <div className="w-4 h-4 border-2 border-slate-300 border-t-slate-800 rounded-full animate-spin"></div>
                        </div>
                      ) : (
                        "Continue"
                      )}
                    </p>
                  </Button>
                  <button
                    className="absolute peer-active:bg-white inset-0 h-9 w-full bg-black border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem] peer-disabled:hidden"
                    id="shadow-button"
                    disabled={isWaiting}
                  ></button>
                </div>
              </div>
            ) : (
              <div className="self-stretch px-10 py-2.5 bg-gray-200 rounded-lg inline-flex justify-center items-center gap-2">
                <div className="justify-start text-zinc-400 text-sm font-medium  leading-tight">
                  Continue
                </div>
              </div>
            )}
          </div>
        )}
        {stage === "loading" && (
          <Loader
            heading="Verification in progress..."
            text="Your verification is in progress on a secure external site. Please wait, and you’ll be redirected back automatically
once it’s complete."
          />
        )}
        {/* {stage === "selfie" && (
          <Selfie
            onComplete={() => {
              setStage("start");
            }}
            setStage={setStage}
          />
        )} */}
        {stage === "start" && (
          <SetupInstructionsComponent
            email="email"
            name="name"
            interviewToken="123"
          />
        )}
      </div>
    </div>
  );
};

export default KycDoc;
