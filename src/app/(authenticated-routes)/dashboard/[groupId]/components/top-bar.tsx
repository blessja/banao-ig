"use client";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useBreadcrumbFromURL } from "@/utils/breadcrumbFromURL";
import { PencilSquareIcon, PlusIcon } from "@heroicons/react/24/outline";
import { FC, useEffect, useRef, useState } from "react";
import RoundButton from "./round-btn";
import RangeSlider from "./range-slider";
import Button from "@/components/Button/Button";
import { HiringGroup, Round } from "@/lib/interfaces";
import { useRouter } from "next/navigation";
import { ChevronLeftIcon, Link } from "lucide-react";
import { cn } from "@/lib/utils";
import { CustomSpinner } from "@/svg";
import arrow from "@/assets/arrow.svg";
import info from "@/assets/info.svg";

import Image from "next/image";
import { sendInterviewAPI } from "@/services/interview";
import { useToast } from "@/components/ui/use-toast";

interface TopBarProps {
  selectedRound: Round | null;
  selectRound: (round: Round) => void | Promise<void>;
  thisGroup: HiringGroup | undefined;
  increaseRound: () => void | Promise<void>;
  setLoading: (value: boolean) => void;
  setAddingCandidate: (value: boolean) => void;
  sendInterviewLoading: boolean;
  sendInterview: () => Promise<void>;
  setSending: (b: any) => void;
  moveToNextRound: () => void;
  selectedRoundNumber: number;
  setSelectedRoundNumber: (value: number) => void;
  movigToNextRound: boolean;
}

const TopBar: FC<TopBarProps> = ({
  setLoading,
  setAddingCandidate,
  selectRound,
  selectedRound,
  thisGroup,
  increaseRound,
  sendInterview,
  sendInterviewLoading,
  setSending,
  moveToNextRound,
  selectedRoundNumber,
  setSelectedRoundNumber,
  movigToNextRound,
}) => {
  // const allCrumbs = useBreadcrumbFromURL();

  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);
  let tabLength = thisGroup?.rounds?.length || 0;
  // Ref to track previous rounds length
  const prevRoundsLength = useRef<number>(thisGroup?.rounds?.length || 0);
  // Ref to know if we just added a round
  const justAddedRound = useRef<boolean>(false);
  const data =
    thisGroup?.rounds?.find((obj) => obj.id === selectedRound?.id)
      ?.candidates || [];
  const { toast } = useToast();

  const atleastOneChecked = data?.some((obj: any) => obj.checked === true);
  const isEveryCheckedCandidateFinished = data
    .filter((candidate) => candidate.checked)
    .every((cnd) => cnd.status === "Finished");

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const goAssessment = () => {
    if (selectedRound) {
      router.push(
        `/dashboard/${thisGroup?.id}/${selectedRound?.id}/editAssessment/manual`
      );
    }
  };

  const goInterview = () => {
    if (selectedRound) {
      router.push(
        `/dashboard/${thisGroup?.id}/${selectedRound?.id}/editInterview`
      );
    }
  };

  const goToGroup = () => {
    if (thisGroup) {
      router.push(`/dashboard/${thisGroup.id}`);
    }
  };

  const goToCallScreening = () => {
    if (selectedRound) {
      router.push(
        `/dashboard/${thisGroup?.id}/${selectedRound?.id}/editAiCall`
      );
    }
  };

  useEffect(() => {
    // On mount or group change, select first round if needed
    if (thisGroup && thisGroup.rounds && thisGroup.rounds.length === 1) {
      selectRound(thisGroup.rounds[0]);
    } else if (
      thisGroup &&
      thisGroup.rounds &&
      thisGroup.rounds.length >= 1 &&
      (!selectedRound ||
        !thisGroup.rounds.some((obj) => obj.id === selectedRound?.id))
    ) {
      selectRound(thisGroup.rounds[0]);
    }
  }, [thisGroup, selectRound, selectedRound]);

  // Effect to select the new round after adding
  useEffect(() => {
    if (
      justAddedRound.current &&
      thisGroup &&
      thisGroup.rounds &&
      thisGroup.rounds.length > prevRoundsLength.current
    ) {
      // Select the last round (newly added)
      selectRound(thisGroup.rounds[thisGroup.rounds.length - 1]);
      justAddedRound.current = false;
    }
    prevRoundsLength.current = thisGroup?.rounds?.length || 0;
  }, [thisGroup?.rounds?.length]);

  return (
    <header className="flex flex-col shadow-sm rounded-b-lg border pt-2 pb-2 px-4 sm:px-6 m-0 bg-white w-full z-[2]">
      {/* Top row: Back arrow and group name/edit icon (mobile) */}
      <div className="flex items-center gap-2 md:hidden mb-1">
        <button onClick={() => router.back()} className="p-2 -ml-2">
          <ChevronLeftIcon className="w-6 h-6" />
        </button>
        <p className="font-bold text-lg">
          {isHydrated ? thisGroup?.group_name : "Loading..."}
        </p>
        <PencilSquareIcon
          onClick={() =>
            router.push(`/dashboard/${thisGroup?.id}/edithiringgroup`)
          }
          className="size-5 cursor-pointer text-gray-400 ml-1"
        />
      </div>

      {/* Desktop: Breadcrumbs and group name/edit icon */}
      <div className="hidden md:flex flex-col gap-1">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink
                href={`/dashboard/${thisGroup?.id}`}
                className="max-w-[150px] sm:max-w-full truncate"
              >
                {thisGroup?.group_name}
              </BreadcrumbLink>
            </BreadcrumbItem>
            {selectedRoundNumber !== -1 && (
              <>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>
                    Round: {selectedRoundNumber}{" "}
                    {selectedRound?.round_type &&
                      " - " + selectedRound?.round_type}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </>
            )}
          </BreadcrumbList>
        </Breadcrumb>
        <div className="flex items-center gap-2 mt-1">
          <p className="font-bold text-xl">
            {isHydrated ? thisGroup?.group_name : "Loading..."}
          </p>
          <PencilSquareIcon
            onClick={() =>
              router.push(`/dashboard/${thisGroup?.id}/edithiringgroup`)
            }
            className="size-5 cursor-pointer text-gray-400 ml-1"
          />
        </div>
      </div>

      <div className="mt-[5.3px] md:mt-7 md:mb-5 flex flex-col lg:flex-row justify-between items-start lg:items-center relative z-0 gap-4 lg:gap-0">
        <div className="w-full flex justify-start items-center gap-2 relative ">
          <div className="w-fitt  md:max-w-[calc(100%-110px)] lg:max-w-[600px] xl:max-w-[700px] 2xl:max-w-[800px] overflow-x-auto">
            <div className="flex justify-start items-center gap-2 pb-1 min-w-max">
              {thisGroup?.rounds?.map((round, index) => (
                <div className="flex-shrink-0" key={index}>
                  <RoundButton
                    setLoading1={setLoading}
                    setAddingCandidate={setAddingCandidate}
                    groupId={thisGroup?.id}
                    selectedRound={selectedRound}
                    selectRound={selectRound}
                    round={round}
                    index={index}
                    key={index}
                    setSelectedRoundNumber={setSelectedRoundNumber}
                    tabLength={tabLength}
                  />
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={async () => {
              justAddedRound.current = true;
              prevRoundsLength.current = thisGroup?.rounds?.length || 0;
              await increaseRound();
              // The effect above will select the new round when it appears
            }}
            className="justify-start min-w-[86px] items-center gap-1 inline-flex text-blue-600 text-sm font-medium font-inter hover:brightness-95 active:brightness-90 flex-shrink-0 ml-2"
          >
            <PlusIcon className="w-4 h-4 relative" />
            <div className="leading-tight tracking-tight">Add round</div>
          </button>
        </div>

        <div className="flex justify-start items-center gap-2 lg:justify-end w-full lg:w-auto flex-shrink-0">
          {}

          {selectedRound && selectedRound.round_type && (
            <>
              <div className="relative  group hidden md:inline-block">
                <Button
                  variant="cubic"
                  className="relative  bg-slate-800  text-white border disabled:bg-gray-300 disabled:text-gray-600 disabled:cursor-not-allowed border-white overflow-hidden"
                  disabled={!atleastOneChecked}
                  onClick={
                    isEveryCheckedCandidateFinished
                      ? moveToNextRound
                      : async () => {
                          await sendInterview();
                          setSending((prev: boolean) => !prev);
                        }
                  }
                >
                  <p className=" text-sm font-medium font-helvetica-neue leading-tight w-35 py-0.5 flex justify-center items-center">
                    {isEveryCheckedCandidateFinished ? (
                      atleastOneChecked ? (
                        <>
                          {" "}
                          {movigToNextRound
                            ? "moving..."
                            : "Move to next round"}
                        </>
                      ) : (
                        ` Send
                        ${
                          selectedRound?.round_type === "Interview"
                            ? "interview"
                            : selectedRound?.round_type === "Call Screening" ||
                              selectedRound?.round_type === "CallScreening"
                            ? "AI Call"
                            : "assessment"
                        }`
                      )
                    ) : sendInterviewLoading ? (
                      <div className="h-[17.5px] w-[111.26px] flex justify-center items-center">
                        <CustomSpinner />
                      </div>
                    ) : (
                      <span
                        className={`flex items-center gap-1 ${
                          selectedRound?.round_type === "Call Screening" ||
                          selectedRound?.round_type === "CallScreening"
                            ? "justify-center"
                            : ""
                        }`}
                      >
                        Send{" "}
                        {selectedRound?.round_type === "Interview"
                          ? "interview"
                          : selectedRound?.round_type === "Call Screening" ||
                            selectedRound?.round_type === "CallScreening"
                          ? "AI Call"
                          : "assessment"}
                        {selectedRound?.round_type === "Assessment" && (
                          <div className="relative group">
                            {/* <Image
                              src={info}
                              alt="Assessment"
                              width={16}
                              height={16}
                              className="cursor-pointer"
                            /> */}
                            <div
                              className="absolute top-12 left-[-370px] w-[445px] bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-[110] flex flex-col gap-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 cursor-text pointer-events-auto group-hover:pointer-events-auto"
                              onMouseDown={(e) => {
                                e.stopPropagation();
                                e.preventDefault();
                              }}
                              onClick={(e) => {
                                e.stopPropagation();
                                e.preventDefault();
                              }}
                            >
                              <p className="text-[14px] text-left text-gray-700 leading-relaxed">
                                120 mins will be held upfront. Final credit
                                adjustment will happen post assessment
                                completion.
                              </p>
                              <button
                                className="text-blue-600 text-sm font-medium hover:underline self-start flex items-center gap-1"
                                onMouseDown={(e) => {
                                  e.stopPropagation();
                                  e.preventDefault();
                                }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  e.preventDefault();
                                  console.log("More Info clicked");
                                }}
                              >
                                More Info{" "}
                                <Image
                                  src={arrow}
                                  alt="Arrow"
                                  width={16}
                                  height={16}
                                />
                              </button>
                            </div>
                          </div>
                        )}
                      </span>
                    )}
                  </p>
                </Button>
              </div>
              <div className="relative group hidden sm:inline-block">
                <Button
                  variant="cubic"
                  className="text-slate-800 peer border border-slate-800 bg-white min-w-[11.7rem] active:bg-[#F4F4F5] active:top-[0.18rem] active:left-[0.18rem] "
                  onClick={
                    selectedRound.round_type === "Assessment"
                      ? goAssessment
                      : selectedRound.round_type === "Interview"
                      ? goInterview
                      : goToCallScreening
                  }
                >
                  <span className="absolute inset-0 overflow-hidden">
                    <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                  </span>
                  <p className="text-slate-800 text-sm font-medium font-helvetica-neue leading-tight whitespace-nowrap">
                    Edit{" "}
                    {selectedRound.round_type === "Call Screening"
                      ? "Call Screening"
                      : selectedRound.round_type.toLowerCase()}
                  </p>
                </Button>
                <button
                  className="absolute inset-0 h-9 w-full peer-active:bg-white bg-black border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                  id="shadow-button"
                ></button>
              </div>
            </>
          )}
        </div>
      </div>
      <style jsx global>{`
        /* Custom scrollbar styling */
        .overflow-x-auto::-webkit-scrollbar {
          height: 6px;
        }

        .overflow-x-auto::-webkit-scrollbar-track {
          background: #f8fafc;
          border-radius: 3px;
        }

        .overflow-x-auto::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 3px;
          transition: background-color 0.2s ease;
        }

        .overflow-x-auto::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }

        /* For Firefox */
        .overflow-x-auto {
          scrollbar-width: thin;
          scrollbar-color: #cbd5e1 #f8fafc;
        }
      `}</style>
    </header>
  );
};

export default TopBar;
