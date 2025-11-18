// src/app/(interview)/interview/page.tsx
"use client";
import React, { useEffect, useState, Suspense, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Button from "@/components/Button/Button";
import { Input } from "@/components/ui/input";
import { CustomSpinner, CustomUploadFileIcon, RippleLoader } from "@/svg";
import { XMarkIcon } from "@heroicons/react/24/outline";
import pdfImg from "@/assets/pdf.png";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { validateEmail } from "@/utils/validations";
import { useToast } from "@/components/ui/use-toast";
import { UploadResumeParams } from "@/lib/interfaces";
import { uploadResumeAPI } from "@/services/candidate";
import { getInterviewDetails, kycStatusCheck } from "@/services/interview";
import background from "@/assets/background.svg";
import restricted from "@/assets/accessrestricted.svg";
import LinearProgress from "@/components/LinearProgress/LiinearProgress";
import InterviewTopBar from "@/components/Interview/InterviewTopBar";
import SetupInstructionsComponent from "./components/SetupInstruction";
import { useRouteSentry } from "@/hooks/useRouteSentry";
import KycDoc from "./components/KycDoc";
import Loader from "./components/Loader";
import Selfie from "./components/Selfie";
import { useSecurityMonitoring } from "@/hooks/useSecurityMonitoring";
import { closeGenericPopup } from "@/store/slices/popupSlice";
import EmergencyExitWarning from "@/components/PopUp/EmergencyExitWarning";
import FullscreenExitWarning from "@/components/PopUp/FullscreenExitWarning";
import LowBatteryWarning from "./components/LowBatteryWarning";
import { useDispatch } from "react-redux";
import { InterviewDetailsData } from "@/services/interface";
import ResumeInterview from "./components/ResumeInterview";

const ClientComponent: React.FC = () => {
  const { captureRouteError } = useRouteSentry("/interview");
  const dispatch = useDispatch();
  const [isWaiting, setIsWaiting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isCheckingInterview, setIsCheckingInterview] = useState(true);
  const [data, setData] = useState<{
    resume: File | null;
    name: string;
    email: string;
  }>({ resume: null, name: "", email: "" });
  const [errors, setErrors] = useState<Record<keyof typeof data, boolean>>({
    name: false,
    email: false,
    resume: false,
  });
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const { toast } = useToast();
  const removeFile = () => setData((prev) => ({ ...prev, resume: null }));
  const [showSetupInstruction, setShowSetupInstruction] = useState(false);
  const [showKycDoc, setShowKycDoc] = useState(false);
  const [showKycVerification, setShowKycVerification] = useState(false);
  const [showSelfie, setShowSelfie] = useState(false);
  const [selfieStage, setSelfieStage] = useState<"start" | "identity" | "selfie" | "loading">("selfie");
  const [kycStatus, setKycStatus] = useState<string>("");
  const [showLowBatteryPopup, setShowLowBatteryPopup] = useState(false);
  const [isCharging, setIsCharging] = useState(false);
  const [showResumeInterview, setShowResumeInterview] = useState(false);
  const searchParams = useSearchParams();
  const uniqueId = searchParams?.get("unique_id");
  const [interviewDetails, setInterviewDetails] = useState<null | InterviewDetailsData>(null)
  const queries = useSearchParams();
  const interviewToken = queries.get("token");
  const name = queries.get("name");
  const email = queries.get("email");

  // Use the security monitoring hook - includes both handlers and popup states
  const {
    handleContinueExam,
    handleForceExit,
    fullscreenExitAttempted,
    showEmergencyExitDialog,
  } = useSecurityMonitoring({ interviewToken, enable: false });

  useEffect(() => {
    // Set name and email from URL params if they exist (even if one is empty)
    setData((prev) => ({
      ...prev,
      ...(name && { name }),
      ...(email && { email }),
    }));
  }, [name, email]);

  // Check battery level on page load
  useEffect(() => {
    const checkBatteryLevel = async () => {
      try {
        // Check if Battery Status API is supported
        if ('getBattery' in navigator) {
          const battery: any = await (navigator as any).getBattery();
          const batteryPercentage = battery.level * 100;
          
          console.log('Battery Level:', batteryPercentage + '%');
          console.log('Is Charging:', battery.charging);
          
          // Set initial charging state
          setIsCharging(battery.charging);
          
          if (batteryPercentage < 50) {
            setShowLowBatteryPopup(true);
          }
            // setShowLowBatteryPopup(true);

          // Listen for charging status changes
          const handleChargingChange = () => {
            console.log('Charging status changed:', battery.charging);
            setIsCharging(battery.charging);
            
            if (battery.charging) {
              console.log('Charger plugged in!');
              toast({
                variant : "success",
                description: "Charger connected. You can now continue!",
              });
            } else {
              console.log('Charger unplugged!');
              const currentBatteryPercentage = battery.level * 100;
              if (currentBatteryPercentage < 50) {
                setShowLowBatteryPopup(true);
              }
            }
          };

          // Listen for battery level changes
          const handleLevelChange = () => {
            const currentBatteryPercentage = battery.level * 100;
            console.log('Battery level changed:', currentBatteryPercentage + '%');
            
            if (currentBatteryPercentage < 50 && !battery.charging) {
              setShowLowBatteryPopup(true);
            }
          };

          battery.addEventListener('chargingchange', handleChargingChange);
          battery.addEventListener('levelchange', handleLevelChange);

          // Cleanup event listeners
          return () => {
            battery.removeEventListener('chargingchange', handleChargingChange);
            battery.removeEventListener('levelchange', handleLevelChange);
          };
        } else {
          console.log('Battery Status API not supported');
        }
      } catch (error) {
        console.error('Error checking battery level:', error);
      }
    };

    checkBatteryLevel();
  }, [toast]);

  useEffect(() => {
    if (interviewToken) {
      setIsCheckingInterview(true);
      (async () => {
        try {
          const res = await getInterviewDetails(interviewToken);
          if (res) {
            setInterviewDetails(res.data);
            // Check if questions_attempted > 0 to show resume interview
            // questions_attempted is at the root level of the response, not in data
            if (res.questions_attempted && res.questions_attempted > 0) {
              setShowResumeInterview(true);
            }
          }
        } catch (error) {
          console.error("Error fetching interview details:", error);
        } finally {
          setIsCheckingInterview(false);
        }
      })();
    }
  }, [interviewToken]);

  // KYC status checking effect
  useEffect(() => {
    if (uniqueId) {
      setShowKycVerification(true);

      const checkKycStatus = async () => {
        try {
          const response = await kycStatusCheck(uniqueId);
          if (response && response.status) {
            setKycStatus(response.status);

            if (response.status === "AUTHENTICATED") {
              setShowKycVerification(false);
              setShowSelfie(true);
              console.log("KYC verification completed successfully");
            } else if (response.status === "EXPIRED" || response.status === "CONSENT_DENIED") {
              setShowKycVerification(false);
              toast({
                variant: "destructive",
                description: response.data.status === "EXPIRED"
                  ? "KYC verification has expired. Please try again."
                  : "KYC verification was denied. Please contact support.",
              });
            }
            // For PENDING status, continue polling
          }
        } catch (error) {
          console.error("Error checking KYC status:", error);
          toast({
            variant: "destructive",
            description: "Error checking verification status. Please try again.",
          });
        }
      };

      // Initial check
      checkKycStatus();

      // Set up polling for PENDING status
      const pollInterval = setInterval(() => {
        if (kycStatus !== "AUTHENTICATED" && kycStatus !== "EXPIRED" && kycStatus !== "CONSENT_DENIED") {
          checkKycStatus();
        } else {
          clearInterval(pollInterval);
        }
      }, 5000); // Poll every 5 seconds

      // Cleanup interval on component unmount
      return () => clearInterval(pollInterval);
    }
  }, [uniqueId, kycStatus, toast]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const allowedTypes = [
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];

      if (!allowedTypes.includes(file.type)) {
        toast({
          variant: "destructive",
          description: "Only PDF and DOCX files are allowed!",
        });
        event.target.value = "";
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        toast({
          variant: "destructive",
          description: "File size exceeds 2 MB. Please upload a smaller file.",
        });
        return;
      }

      setUploading(true);
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setUploading(false);
            return 100;
          }
          return prev + 10;
        });
      }, 500);
      setData((prev) => ({ ...prev, resume: file }));
    }
  };

  function formatFileSize(bytes: number) {
    const units = ["B", "KB", "MB", "GB", "TB"];
    let unitIndex = 0;

    while (bytes >= 1024 && unitIndex < units.length - 1) {
      bytes /= 1024;
      unitIndex++;
    }

    return `${bytes.toFixed(2)} ${units[unitIndex]}`;
  }

  const handleSubmit: React.FormEventHandler = async (e) => {
    e.preventDefault();

    try {
      // check if the tearms & conditions is checked or not
      if (!isChecked && checkBoxRef && checkBoxRef.current) {
        checkBoxRef.current.focus();
        toast({
          variant: "destructive",
          description: "Please accept the terms & conditions.",
        });

        return;
      }
      setIsWaiting(true);
      if (!interviewToken) {
        toast({
          variant: "destructive",
          description: "Interview Token is necessary",
        });
        return;
      }

      const localErrors: Record<keyof typeof data, boolean> = {
        name: false,
        email: false,
        resume: false,
      };
      let hasErrors = false;

      // Validate email only if provided
      if (data.email && !validateEmail(data.email)) {
        localErrors.email = true;
        hasErrors = true;
        toast({
          variant: "destructive",
          description: "Please enter a valid email",
        });
      }

      // Validate name only if provided
      if (data.name && data.name.length < 2) {
        localErrors.name = true;
        hasErrors = true;
        toast({
          variant: "destructive",
          description: "Please enter a valid name",
        });
      }

      // Validate resume file
      if (!data.resume) {
        localErrors.resume = true;
        hasErrors = true;
        toast({
          variant: "destructive",
          description: "Please add a resume",
        });
      } else if (data.resume.size > 2 * 1024 * 1024) {
        localErrors.resume = true;
        hasErrors = true;
        toast({
          variant: "destructive",
          description: "File size exceeds 2 MB. Please upload a smaller file.",
        });
      }

      setErrors(localErrors);

      if (hasErrors) {
        return;
      }

      const payloadData: UploadResumeParams = {
        file: data.resume as File,
        token: interviewToken,
      };

      const resp = await uploadResumeAPI(payloadData);

      if (resp && resp.status === "error") {
        console.warn("resplll", resp);
        toast({
          variant: "destructive",
          description: resp.message.message,
        });
        return;
      }

      // Check if KYC verification is enabled in interview settings
      if (interviewDetails?.interview_settings?.kyc_verification) {
        setShowKycDoc(true);
      } else {
        // Skip KYC and go directly to setup instructions
        setShowSetupInstruction(true);
      }
    } catch (error: any) {
      captureRouteError(error, {
        action: "handleSubmit",
        token: interviewToken ? "present" : "missing",
        hasResume: !!data.resume,
        fileName: data.resume?.name,
        fileSize: data.resume?.size,
      });
      console.log("error", error);
      toast({
        variant: "destructive",
        description: "Some error occurred, resume may not have been uploaded.",
      });
    } finally {
      setIsWaiting(false);
    }
  };

  const currentPath = usePathname();

  const onSkip = () => { };

  const [isChecked, setIsChecked] = useState(false);
  const checkBoxRef = useRef<HTMLInputElement>(null);
  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
  };

  return (
    <>
      <InterviewTopBar
        currentPath={currentPath}
        onSkip={onSkip}
        className={cn(
          currentPath === "/interview" || currentPath === "/start-assessment"
            ? "bg-white"
            : currentPath === "/assessment"
              ? "bg-transparent"
              : "bg-neutral-50"
        )}
      />

      <LowBatteryWarning
        isOpen={showLowBatteryPopup}
        isCharging={isCharging}
        onContinue={() => setShowLowBatteryPopup(false)}
      />

      {!showLowBatteryPopup && (
        <>
          <div className="block md:hidden min-w-[1100px] font-inter">
        <div className=" fixed inset-0 flex justify-center items-center">
          <div className="relative w-full   border  flex flex-col justify-center pt-8">
            <Image
              src={background}
              alt="Background Image"
              className="w-full  object-cover z-0"
            />
            <div className="absolute inset-0 flex flex-col justify-center items-center z-10">
              <h2 className="text-blue-500 text-2xl font-helvetica-neue mt-14">
                Access Restricted!
              </h2>
              <Image
                src={restricted}
                alt="Restriction Image"
                className="mt-14 mb-14"
              />
              <p className="text-center font-helvetica-neue ps-4 pe-4 pt-4">
                This interview can only be completed in a laptop .
              </p>
              <p className="text-center font-helvetica-neue ps-4 pe-4">
                {" "}
                Please switch to laptop to continue.
              </p>
            </div>
          </div>
        </div>
      </div>
      {isCheckingInterview ? (
        <div className="fixed inset-0 z-20 hidden md:flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <RippleLoader />
            <p className="text-slate-600 text-base font-medium font-inter">
              Loading interview...
            </p>
          </div>
        </div>
      ) : showKycVerification && uniqueId ? (
        <div className="fixed inset-0 z-20 flex items-center justify-center">
          <Loader
            heading="Verification in progress..."
            text="Your verification is in progress on a secure external site. Please wait, and you'll be redirected back automatically once it's complete."
          />
        </div>
      ) : showSelfie ? (
        <div className="fixed inset-0 z-20 flex items-center justify-center">
          <Selfie
            onComplete={() => {
              setShowSelfie(false);
              setShowSetupInstruction(true);
            }}
            setStage={setSelfieStage}
            name={data.name || name || ""}
            uniqueId={uniqueId || ""}
          />
        </div>
      ) : showKycDoc && interviewToken && interviewDetails?.interview_settings?.kyc_verification ? (
        <div className="fixed inset-0 z-20 flex items-center justify-center">
          <KycDoc
            interviewToken={interviewToken}
            name={data.name || name || ""}
            email={data.email || email || ""}
          />
        </div>
      ) : showSetupInstruction && interviewToken ? (
        <SetupInstructionsComponent
          interviewToken={interviewToken}
          name={name || data.name || ""}
          email={email || data.email || ""}
        />
      ) : showResumeInterview ? (
        <div className=" fixed inset-0 top-24 left-0 right-0 overflow-y-auto hidden md:block">
          <ResumeInterview data={{ name: data.name || name || "", email: data.email || email || "" }} />
        </div>
      ) : (
        <div className=" fixed inset-0 top-24 left-0 right-0 overflow-y-auto hidden md:block">
          <form
            onSubmit={handleSubmit}
            className="w-full min-h-[40rem]  flex justify-center items-center"
          >
            <div className="w-[45rem] px-6 pt-6 pb-8 bg-white rounded-lg border border-gray-200 flex-col justify-start items-start gap-8 inline-flex">
              <div className="self-stretch  flex-col justify-start items-start gap-7 flex">
                <div className="flex-col justify-start items-start gap-1 flex">
                  <p className="text-slate-800 heading-5-bold">
                    Personal Information
                  </p>
                  <p className="text-zinc-400 text-sm font-normal font-inter leading-tight">
                    Before you’ll start the interview, You need to fill some
                    info to confirm you’re the right candidate.
                  </p>
                </div>
                <div className="self-stretch  flex-col justify-start items-start gap-8 flex font-inter">
                  <div className="self-stretch  flex-col justify-start items-start gap-3 flex">
                    <div className="self-stretch  flex-col justify-start items-start gap-2 flex">
                      <p className="text-slate-800 text-sm font-normal leading-tight">
                        Full name {!name && <span className="text-zinc-400 text-xs">(Optional)</span>}
                      </p>
                      <Input
                        disabled={!!name}
                        name="name"
                        accept=".pdf,.docx"
                        value={data.name}
                        onChange={(e) => setData((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="Enter your first name"
                        className={cn(
                          "w-full py-3.5 px-4 h-12 rounded-lg shadow placeholder:text-gray-400 placeholder:text-sm",
                          errors.name && "border-red-600"
                        )}
                      />
                    </div>
                    <div className="self-stretch  flex-col justify-start items-start gap-2 flex">
                      <p className="text-slate-800 text-sm font-normal leading-tight">
                        Email {!email && <span className="text-zinc-400 text-xs">(Optional)</span>}
                      </p>
                      <Input
                        disabled={!!email}
                        name="email"
                        value={data.email}
                        onChange={(e) => setData((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="Enter your email address"
                        className={cn(
                          "w-full py-3.5 px-4 h-12 rounded-lg shadow placeholder:text-gray-400 placeholder:text-sm",
                          errors.email && "border-red-600"
                        )}
                      />
                    </div>
                    <div className="self-stretch  flex-col justify-start items-start gap-2 flex">
                      <p className="text-slate-800 text-sm font-normal font-inter leading-tight">
                        Upload your resume
                      </p>
                      {data.resume ? (
                        <div className="w-full h-14 p-3 bg-neutral-100 rounded-lg border border-zinc-200 gap-4 flex flex-col justify-start items-start relative">
                          <div className="self-stretch justify-start items-center gap-[0.6875rem] inline-flex">
                            <div className="w-8 h-8 relative">
                              <div className="w-8 h-8 left-0 top-0 absolute bg-white rounded-lg border border-gray-200" />
                              <Image
                                className="w-5 h-5 left-[6px] top-[6.50px] absolute opacity-70"
                                src={pdfImg}
                                alt="sample pdf icon"
                              />
                            </div>
                            <div className="flex-col justify-start items-start gap-1 inline-flex">
                              <p className="text-black text-xs font-medium font-inter leading-[0.875rem]">
                                {data.resume.name}
                              </p>
                              <p className="text-zinc-400 text-[0.6875rem] font-normal font-inter leading-3">
                                {formatFileSize(data.resume.size)}
                              </p>
                            </div>
                          </div>
                          <XMarkIcon
                            onClick={removeFile}
                            className="w-4 h-4 absolute cursor-pointer text-slate-500 top-5 right-3 flex-col justify-start items-start flex"
                          />
                        </div>
                      ) : (
                        <div className="self-stretch transition-all duration-200 relative  px-full py-14 bg-white hover:bg-indigo-50 rounded-xl border border-zinc-200 hover:border-blue-400 border-dashed flex-col justify-start items-center gap-2 flex">
                          <CustomUploadFileIcon className="cursor-pointer" />
                          <div className="justify-start items-start gap-1 inline-flex">
                            <p className="text-black text-sm font-normal font-inter leading-tight">
                              Drag and drop file here or
                            </p>
                            <u className="text-black text-sm font-medium font-inter leading-tight cursor-pointer">
                              Choose file
                            </u>
                          </div>
                          <input
                            type="file"
                            accept=".pdf,.docx"
                            multiple={false}
                            className="absolute top-0 left-0 inset-0 z-[1] w-full  opacity-0 cursor-pointer"
                            onChange={handleFileChange}
                          />
                        </div>
                      )}
                      {uploading && (
                        <div className="w-full flex flex-col items-center">
                          <LinearProgress progress={progress} />
                        </div>
                      )}
                    </div>

                    <div className="flex items-center mt-5">
                      <div className="relative w-6 h-6 flex items-center">
                        <input
                          ref={checkBoxRef}
                          type="checkbox"
                          id="agreeCheckbox"
                          name="agreeCheckbox"
                          checked={isChecked}
                          onChange={handleCheckboxChange}
                          className={`w-6 h-6 border rounded-md cursor-pointer appearance-none transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${isChecked
                              ? "bg-blue-600 border-blue-600"
                              : "border-gray-300 bg-white"
                            }`}
                        />
                        {isChecked && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <svg
                              width="12"
                              height="9"
                              viewBox="0 0 12 9"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              className="text-white"
                            >
                              <path
                                d="M1 4L4.5 7.5L11 1"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                        )}
                      </div>
                      <p className="w-56 h-5 text-sm tracking-[-2%] whitespace-nowrap ml-2 text-[#858585]">
                        I agree to the{" "}
                        <a
                          href="/terms-and-conditions"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-2 cursor-pointer"
                        >
                          terms and conditions
                        </a>
                      </p>
                    </div>
                  </div>
                  <div className="relative w-full z-0">
                    <div className="relative w-full inline-block group">
                      <Button
                        variant="cubic"
                        type="submit"
                        className="relative peer active:bg-[#F8F8F8] py-2.5 active:left-[0.18rem]  active:top-[0.18rem] overflow-visible border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white border text-slate-800 "
                      >
                        <span className="absolute inset-0 overflow-hidden">
                          <span className="block  w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-160"></span>
                        </span>
                        <p className="text-sm font-medium font-inter leading-tight">
                          {isWaiting ? (
                            <div className="flex justify-center items-center h-[18px]">
                              <CustomSpinner />
                            </div>
                          ) : (
                            "Continue"
                          )}
                        </p>
                      </Button>
                      <button
                        className="absolute peer-active:bg-white inset-0 h-9 w-full bg-black border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                        id="shadow-button"
                      ></button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      )}
        </>
      )}

      <FullscreenExitWarning
        isOpen={fullscreenExitAttempted}
        onClose={() => {
          dispatch(closeGenericPopup("fullscreenExitWarning"));
        }}
        onContinue={() => {
          dispatch(closeGenericPopup("fullscreenExitWarning"));
        }}
      />
      <EmergencyExitWarning
        isOpen={showEmergencyExitDialog}
        onClose={() => {
          dispatch(closeGenericPopup("emergencyExitWarning"));
        }}
        onContinue={handleContinueExam}
        onForceExit={handleForceExit}
      />
    </>
  );
};

const InterviewPage: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ClientComponent />
    </Suspense>
  );
};

export default InterviewPage;