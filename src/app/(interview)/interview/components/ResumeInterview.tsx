"use client";
import Button from "@/components/Button/Button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { CustomSpinner } from "@/svg";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useState } from "react";

const ResumeInterview = ({ data }: any) => {
  const [isWaiting, setIsWaiting] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const interviewToken = searchParams.get("token");
  const email = searchParams.get("email");
  const name = searchParams.get("name");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsWaiting(true);
    
    // Navigate to start-interview page
    router.push(
      `/start-interview?token=${interviewToken}&email=${email}&name=${name}`
    );
  }
  
  return (
    <form
      className="w-full min-h-[40rem]  flex justify-center items-center"
      onSubmit={handleSubmit}
    >
      <div className="w-[45rem] px-6 pt-6 pb-8 bg-white rounded-lg border border-gray-200 flex-col justify-start items-start gap-8 inline-flex">
        <div className="self-stretch  flex-col justify-start items-start gap-7 flex">
          <div className="flex-col justify-start items-start gap-1 flex">
            <p className="text-slate-800 heading-5-bold">
              Personal Information
            </p>
            <p className="text-zinc-400 text-sm font-normal font-inter leading-tight">
              Before you’ll start the interview, You need to fill some info to
              confirm you’re the right candidate.
            </p>
          </div>
          <div className="self-stretch  flex-col justify-start items-start gap-8 flex font-inter">
            <div className="self-stretch  flex-col justify-start items-start gap-3 flex">
              <div className="self-stretch  flex-col justify-start items-start gap-2 flex">
                <p className="text-slate-800 text-sm font-normal leading-tight">
                  Full name
                </p>
                <Input
                  disabled
                  name="name"
                  accept=".pdf,.docx"
                  value={data.name}
                  placeholder="Enter your first name"
                  className={cn(
                    "w-full py-3.5 px-4 h-12 rounded-lg shadow placeholder:text-gray-400 placeholder:text-sm"
                  )}
                />
              </div>
              <div className="self-stretch  flex-col justify-start items-start gap-2 flex">
                <p className="text-slate-800 text-sm font-normal leading-tight">
                  Email
                </p>
                <Input
                  disabled
                  name="email"
                  value={data.email}
                  placeholder="Enter your email address"
                  className={cn(
                    "w-full py-3.5 px-4 h-12 rounded-lg shadow placeholder:text-gray-400 placeholder:text-sm"
                  )}
                />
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
                      "Resume Interview"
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
  );
};

export default ResumeInterview;
