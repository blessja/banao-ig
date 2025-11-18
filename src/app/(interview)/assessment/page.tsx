"use client";
import { FC, useEffect, useState } from "react";
import {
  ClipboardDocumentCheckIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import FormClientComponent from "./FormClientComponent";
import { assessment_detail, start_assesment } from "@/services/assessment";
import { RippleLoader, CheckedCirlceIcon } from "@/svg";
import { useToast } from "@/components/ui/use-toast";
import Image from "next/image";
import background from "@/assets/background.svg";
import restricted from "@/assets/accessrestricted.svg";
import { AssessmentDetailsData } from "@/services/interface";
import LowBatteryWarning from "../interview/components/LowBatteryWarning";

interface PageProps { }

const Page: FC<PageProps> = () => {
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [userDetail, setUserDetail] = useState({ name: "", email: "" });
  const [questionCount, setQuestionCount] = useState<number | undefined>();
  const [isAllowedToStart, setIsAllowedToStart] = useState(false);
  const [assessmentDetails , setAssessmentDetails] = useState<AssessmentDetailsData | null>(null)
  const [data, setData] = useState<{ data: { assessment_role: string } }>({
    data: { assessment_role: "" },
  });
  const [showLowBatteryPopup, setShowLowBatteryPopup] = useState(false);
  const [isCharging, setIsCharging] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Ensure the code only runs in the browser
    if (typeof window !== "undefined") {
      const searchParams = new URLSearchParams(window.location.search);
      const tokenParam = searchParams.get("token");
      const nameParam = searchParams.get("name");
      const emailParam = searchParams.get("email");

      if (tokenParam) {
        setToken(tokenParam);
        // Set name and email independently, even if one or both are missing
        setUserDetail({ 
          name: nameParam || "", 
          email: emailParam || "" 
        });
      }
    }
  }, []);
  console.warn("tokennn", token);

  useEffect(() => {
    const fetchDataAndInitialize = async () => {
      if (!token) return;

      // setLoading(true);

      // try {
      //   const dataGet = await assessment_detail(token);
      //   if (dataGet.status === "success") {
      //     setData(dataGet);
      //     setQuestionCount(dataGet.data.question_count);
      //   } else {
      //     toast({
      //       description: (
      //         <div className="flex gap-2 items-center">
      //           <CheckedCirlceIcon />
      //           <p>Error Fetching Data</p>
      //         </div>
      //       ),
      //       variant: "destructive",
      //     });
      //   }
      // } catch (error) {
      //   toast({
      //     description: (
      //       <div className="flex gap-2 items-center">
      //         <CheckedCirlceIcon />
      //         <p>Error Fetching Data</p>
      //       </div>
      //     ),
      //     variant: "destructive",
      //   });
      // } finally {
      //   setLoading(false);
      // }

      // try {
      //   const response = await start_assesment(token);


      //   if (response.status === "success") {
      //     console.log(response);
      //     setIsAllowedToStart(true)
      //     setLoading(false);

      //   } else {
      //     toast({
      //       description: (
      //         <div className="flex gap-2 items-center">
      //           <CheckedCirlceIcon />
      //           <p>Error Fetching Data</p>
      //         </div>
      //       ),
      //       variant: "destructive",
      //     });
      //   }
      // } catch (error) {
      //   console.log("error starting the assesment", error)

      // } finally {
      //   setLoading(false);

      // }
    };

    fetchDataAndInitialize();
  }, [token, toast]);

  // if (loading) return <RippleLoader />;

  useEffect(() => {
    if (token) {
      (async () => {
        setLoading(true)
        try {
          const response = await assessment_detail(token);
          const totalQuestion = Number(response?.data.question_count) + Number(response?.data.coding_question_count)
          if(response)setAssessmentDetails(response?.data)
          setQuestionCount(totalQuestion)
          console.log(response)
        } catch (error) {
          setLoading(false)
          console.error("error loading assessment data")
        } finally {
          setLoading(false)
        }
      })()
    }
  }, [token])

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

          // Listen for charging status changes
          const handleChargingChange = () => {
            console.log('Charging status changed:', battery.charging);
            setIsCharging(battery.charging);
            
            if (battery.charging) {
              console.log('Charger plugged in!');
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

  return (
    <>
      <LowBatteryWarning
        isOpen={showLowBatteryPopup}
        isCharging={isCharging}
        onContinue={() => setShowLowBatteryPopup(false)}
      />

      {!showLowBatteryPopup && (
        <>
          {loading ? (<div className="flex flex-col justify-center items-center min-h-[400px]">
        <RippleLoader />
        <p className="mt-4 text-gray-600 font-medium">
          {loading ? "Loading..." : "Loading..."}
        </p>
      </div> ) : (
        <>

          <div className="block md:hidden min-w-[1100px]">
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
          <div className="hidden md:block">
            <div className="bg-neutral-50 fixed inset-0 flex justify-start items-start">
              <div className="w-[36rem] h-full bg-white border border-gray-200 flex flex-col justify-center items-end 2xl:pl-[calc(50vw-36rem)] pt-8">
                <div className="w-[31rem] h-80 flex-col justify-start items-start gap-12 inline-flex">
                  <div className="h-48 flex-col justify-start items-start gap-4 flex">
                    {userDetail.name && (
                      <p className="text-neutral-600 pe-2 text-sm font-medium font-inter leading-tight">
                        Hey {userDetail.name} 👋,
                      </p>
                    )}
                    <p className="text-slate-800 text-[2.5rem] font-bold font-inter leading-[3.25rem]">
                      Welcome to {data.data.assessment_role || ""} assessment.
                    </p>
                  </div>
                  <div className="flex-col justify-start items-start gap-4 flex">
                    <p className="text-zinc-400 text-[0.8125rem] font-medium font-inter leading-none">
                      Assessment details
                    </p>
                    <div className="flex-col justify-start items-start gap-2 flex">
                      <div className="justify-start items-center gap-2.5 inline-flex">
                        <ClipboardDocumentCheckIcon className="w-5 h-5 relative" />
                        <div className="text-slate-800 text-sm font-normal font-inter leading-tight">
                          {questionCount} questions total
                        </div>
                      </div>
                      <div className="justify-start items-center gap-2.5 inline-flex">
                        <ClockIcon className="w-5 h-5 relative" />
                        <div className="text-slate-800 text-sm font-normal font-inter leading-tight">
                          {questionCount && Math.round(Number(assessmentDetails?.question_count) * 1.5 + Number(assessmentDetails?.coding_question_count) * 3)} minutes to complete the test
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-full flex pt-8 justify-start items-center pl-18">
                <FormClientComponent
                  name={userDetail.name}
                  email={userDetail.email}
                  token={token || ""}
                  isAllowed={isAllowedToStart}
                />
              </div>
            </div>
          </div>

        </>
      )}
      </>
    )}

    </>
  );
};

export default Page;

{
  /*
  "use client";
  import { FC, useEffect, useState } from "react";
import { ClipboardDocumentCheckIcon, ClockIcon } from "@heroicons/react/24/outline";
import FormClientComponent from "./FormClientComponent";

interface PageProps {}

interface AssessmentDetails {
  candidateName: string;
  companyName: string;
  assessmentType: string;
  totalQuestions: number;
  timeLimit: string;
}

const Page: FC<PageProps> = () => {
  const [assessmentDetails, setAssessmentDetails] = useState<AssessmentDetails | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("#");
        const data = await response.json();
        setAssessmentDetails(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="bg-neutral-50 fixed inset-0 flex justify-start items-start">
      <div className="w-[36rem] h-full bg-white border border-gray-200 flex flex-col justify-center items-end 2xl:pl-[calc(50vw-36rem)] pt-8">
        {assessmentDetails ? (
          <div className="w-[31rem] h-80 flex-col justify-start items-start gap-12 inline-flex">
            <div className="h-48 flex-col justify-start items-start gap-4 flex">
              <p className="text-neutral-600 text-sm font-medium font-inter leading-tight">
                Hey {assessmentDetails.candidateName} 👋,
              </p>
              <p className="text-slate-800 text-[2.5rem] font-bold font-inter leading-[3.25rem]">
                Welcome to {assessmentDetails.companyName} {assessmentDetails.assessmentType} assessment.
              </p>
            </div>
            <div className="flex-col justify-start items-start gap-4 flex">
              <p className="text-zinc-400 text-[0.8125rem] font-medium font-inter leading-none">
                Assessment details
              </p>
              <div className="flex-col justify-start items-start gap-2 flex">
                <div className="justify-start items-center gap-2.5 inline-flex">
                  <ClipboardDocumentCheckIcon className="w-5 h-5 relative" />
                  <div className="text-slate-800 text-sm font-normal font-inter leading-tight">
                    {assessmentDetails.totalQuestions} questions total
                  </div>
                </div>
                <div className="justify-start items-center gap-2.5 inline-flex">
                  <ClockIcon className="w-5 h-5 relative" />
                  <div className="text-slate-800 text-sm font-normal font-inter leading-tight">
                    {assessmentDetails.timeLimit} to complete the test
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <p>Loading...</p>
        )}
      </div>
      <div className="h-full flex pt-8 justify-start items-center pl-18">
        <FormClientComponent />
      </div>
    </div>
  );
};

export default Page;
*/
}
