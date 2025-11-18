"use client";

import { FC } from "react";
import InterviewTopBar from "../Interview/InterviewTopBar";
import { cn } from "@/utils/cn";
import { useSelector } from "react-redux";
import { MainState } from "@/store/store";
import { usePathname } from "next/navigation";
import Image from "next/image";
import background from "@/assets/background.svg";
import restricted from "@/assets/accessrestricted.svg";

interface InterviewLayoutProps {
  children: React.ReactNode;
}

const InterviewLayout: FC<InterviewLayoutProps> = ({ children }) => {
  const { allowRecording } = useSelector(
    (state: MainState) => state.recorderSlice
  );
  const currentPath = usePathname();

  if (currentPath.startsWith("/start-assessment")) {
    return <>{children}</>;
  }

  const onSkip = () => {};

  return (
    <>
      {/* Mobile Screen View */}
      <div className="block lg:hidden min-w-[1100px] mobile-screen">
        <div className="fixed inset-0 flex justify-center items-center">
          <div className="relative w-full border flex flex-col justify-center pt-8">
            <Image
              src={background}
              alt="Background Image"
              className="w-full object-cover z-0"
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
                This interview can only be completed on a laptop.
              </p>
              <p className="text-center font-helvetica-neue ps-4 pe-4">
                Please switch to a laptop to continue.
              </p>
            </div>
          </div>
        </div>
      </div>
      <main
        className={cn(
          "w-full h-full relative top-0 min-h-screen transition-all",
          allowRecording
            ? "bg-blue-50"
            : currentPath === "/interview"
            ? "bg-neutral-50"
            : "bg-white",
          "hidden sm:hidden md:hidden lg:block"
        )}
      >
        <div className="block md:hidden min-w-[1100px] mobile-screen">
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
        {children}
      </main>
    </>
  );
};

export default InterviewLayout;

{
  /*"use client";

import { FC } from "react";
import InterviewTopBar from "../Interview/InterviewTopBar";
import { cn } from "@/utils/cn";
import { useSelector } from "react-redux";
import { MainState } from "@/store/store";
import { usePathname } from "next/navigation";

interface InterviewLayoutProps {
  children: React.ReactNode;
}

const InterviewLayout: FC<InterviewLayoutProps> = ({ children }) => {
  const { allowRecording } = useSelector(
    (state: MainState) => state.recorderSlice
  );
  const currentPath = usePathname();
  return (
    <main
      className={cn(
        "w-full h-full relative top-0 min-h-screen transition-all",
        allowRecording
          ? "bg-blue-50"
          : currentPath === "/interview"
          ? "bg-neutral-50"
          : "bg-white"
      )}
    >
      <InterviewTopBar
      currenPath={currentPath}
        className={cn(
          currentPath === "/interview" || currentPath === "/start-assessment"
            ? "bg-white"
            : currentPath === "/assessment"
            ? "bg-transparent"
            : "bg-neutral-50"
        )}
      />
      {children}
    </main>
  );
};

export default InterviewLayout;
*/
}
