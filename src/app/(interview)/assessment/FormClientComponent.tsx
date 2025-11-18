"use client";

import { FC, useState } from "react";
import { Input } from "@/components/ui/input";
import Button from "@/components/Button/Button";
import { useRouter } from "next/navigation";
import { CheckedCirlceIcon, CustomSpinner } from "@/svg";
import { start_assesment } from "@/services/assessment";
import { toast } from "@/components/ui/use-toast";

interface FormClientProps {
  name: string;
  email: string;
  token: string;
  isAllowed: boolean;
}

const FormClientComponent: FC<FormClientProps> = ({
  name,
  email,
  token,
  isAllowed,
}) => {
  const router = useRouter();
  const [isWaiting, setIsWaiting] = useState(false);

  const startAssessment = async () => {
    try {
      setIsWaiting(true);
      const response = await start_assesment(token);
      if (response.status === "success") {
        setTimeout(() => {
          router.push(
            `/start-assessment?token=${token}&email=${email}&name=${name}`
          );
        }, 1500);
      } else {
        toast({
          description: (
            <div className="flex gap-2 items-center">
              <CheckedCirlceIcon />
              <p>Error Fetching Data</p>
            </div>
          ),
          variant: "destructive",
        });
      }
    } catch (error) {
      console.log("error starting the assesment", error);
      setIsWaiting(false);
    }
  };
  return (
    <div className="w-fit xl:w-[50vw] max-w-[45rem] px-6 pt-6 pb-8 bg-white rounded-lg border border-gray-200 flex-col justify-start items-start gap-8 inline-flex">
      <div className="self-stretch flex-col justify-start items-start gap-14 flex">
        <div className="flex-col justify-start items-start gap-1 flex">
          <p className="text-slate-800 text-xl font-bold font-inter leading-7">
            Confirm your details
          </p>
          <p className="text-zinc-400 text-sm font-normal font-inter leading-tight">
            Before you’ll start the interview, You need to confirm you’re the
            right candidate.
          </p>
        </div>
        <div className="self-stretch h-[164px] flex-col justify-start items-start gap-3 flex">
          <div className="self-stretch flex-col justify-start items-start gap-2 flex">
            <p className="text-slate-800 text-sm font-normal font-inter leading-tight">
              Full name
            </p>
            <Input
              disabled
              value={name}
              className="px-4 py-3.5 text-slate-500 text-sm font-normal leading-tight border-zinc-200 bg-gray-200 shadow-sm"
            />
          </div>
          <div className="self-stretch flex-col justify-start items-start gap-2 flex">
            <p className="text-slate-800 text-sm font-normal font-inter leading-tight">
              Email {!email && <span className="text-zinc-400 text-xs">(Optional)</span>}
            </p>
            <Input
              disabled
              value={email}
              className="px-4 py-3.5 text-slate-500 text-sm font-normal leading-tight border-zinc-200 bg-gray-200 shadow-sm"
            />
          </div>
        </div>
      </div>
      <div className="relative z-0 w-full">
        <div className="relative w-full group inline-block">
          <Button
            variant="cubic"
            onClick={startAssessment}
            className="relative peer active:bg-[#F8F8F8] active:left-[0.18rem]  active:top-[0.18rem] overflow-visible border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white border text-slate-800 "
          >
            <span className="absolute inset-0 overflow-hidden">
              <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-160"></span>
            </span>
            <p>
              {isWaiting ? (
                <div className="flex justify-center items-center h-[18px]">
                  <CustomSpinner />
                </div>
              ) : (
                "Confirm & Start the test"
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
  );
};

export default FormClientComponent;
