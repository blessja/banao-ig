"use client";

import { Filter } from "../../../../../../constants";
import Button from "@/components/Button/Button";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import SearchBar from "@/components/Search/SearchBar";
import { Checkbox } from "@/components/ui/checkbox";
import Cell from "@/components/Button/Cell";
import {
  FC,
  LegacyRef,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import { useToast } from "@/components/ui/use-toast";
import { HiringGroup, PayloadForTest, Round } from "@/lib/interfaces";
import { CustomSpinner } from "@/svg";
import RangeSlider from "./range-slider";
import { detail } from "@/services/authentication";
import { useRouter } from "next/navigation";
import Image from "next/image";
import info from "@/assets/info.svg";
import arrow from "@/assets/arrow.svg";
import { Hourglass, DownloadCloud } from "lucide-react";
import { donwloadAllReport } from "@/services/report";

interface searchfilterProps {
  setSending: (b: any) => void;
  onSearchChange: (str: string) => void | Promise<void>;
  toggleFilterShow: (bool?: boolean) => void;
  showFilters: boolean;
  allFilters: Filter[];
  toggleFilterSelection: (i: number, j: number) => void;
  toggleFilterSelectionChip: (i: number, j: number) => void;
  applyFilters: () => void;
  toggleShow: () => void;
  atleastOneChecked?: boolean | undefined;
  optionsRef: LegacyRef<HTMLDivElement>;
  showOptions: boolean;
  allOptions: {
    text: string;
    onClick?: (() => void | Promise<void>) | undefined;
    textColor?: string | undefined;
  }[];
  thisGroup: HiringGroup | undefined;
  selectedRound: Round | null;
  moveToNextRound: () => void;
  clearAllColumnFilters: (i: number) => void;
  updateFilterShow: (arg: boolean) => void;
  sendInterview: () => Promise<void>;
  sendInterviewLoading: boolean;
  min: number | undefined;
  max: number | undefined;
  setMin: React.Dispatch<SetStateAction<number | undefined>>;
  setMax: React.Dispatch<SetStateAction<number | undefined>>;
  movigToNextRound: boolean;
}

const SearchFilter: FC<searchfilterProps> = ({
  setSending,
  onSearchChange,
  toggleFilterShow,
  updateFilterShow,
  showFilters,
  allFilters,
  applyFilters,
  toggleFilterSelection,
  toggleFilterSelectionChip,
  toggleShow,
  optionsRef,
  showOptions,
  allOptions,
  moveToNextRound,
  clearAllColumnFilters,
  thisGroup,
  selectedRound,
  sendInterview,
  sendInterviewLoading,
  min,
  max,
  setMax,
  setMin,
  movigToNextRound,
}) => {
  const data =
    thisGroup?.rounds?.find((obj) => obj.id === selectedRound?.id)
      ?.candidates || [];
  const { toast } = useToast();

  const [scoreFilters, setScoreFilters] = useState<
    { min: number | undefined; max: number | undefined }[]
  >([]);
  const router = useRouter();
  const [sliderDetails, setSliderDetails] = useState({
    totalValue: "",
    remainingValue: "",
    type: "",
  });

  useEffect(() => {
    const getsliderDetails = async () => {
      const data = await detail();
      if (data.status === "success") {
        console.warn("workspace_detail", data.workspace_detail);

        if (selectedRound?.round_type === "Interview") {
          setSliderDetails({
            totalValue: data.workspace_detail?.last_recharge_credit_minutes,
            remainingValue: data.workspace_detail?.credit_minutes_left,
            type: "Interview",
          });
        } else {
          setSliderDetails({
            totalValue: data.workspace_detail?.last_recharge_credit_minutes,
            remainingValue: data.workspace_detail?.credit_minutes_left,
            type: "Assessment",
          });
        }
      }
    };
    getsliderDetails();
  }, [router, selectedRound]);

  const allCheckedFilters = allFilters.flatMap((filterGroup, i) =>
    filterGroup.filters
      .map((filter, j) => ({ ...filter, i, j }))
      .filter(({ ...filter }) => filter.checked)
  );

  const atleastOneChecked = data?.some((obj: any) => obj.checked === true);

  const isEveryCheckedCandidateFinished = data
    .filter((candidate) => candidate.checked)
    .every((cnd) => cnd.status === "Finished");

  const backdropRef = useRef<HTMLDivElement>(null);
  const filtersRef = useRef<HTMLDivElement>(null);

  const clearMinMax = () => {
    setMin(0);
    setMax(100);
  };

  const handleApplyRangeFilter = () => {
    if (min !== undefined && max !== undefined) {
      if (min > max) {
        toast({
          variant: "destructive",
          description: "Min value should not be greater than Max value",
        });
        setMin(max);
        return;
      }
      if (min < 0) {
        toast({
          variant: "destructive",
          description: "Min value can't be lesser than 0",
        });
        setMin(0);
      }
      if (max > 100) {
        toast({
          variant: "destructive",
          description: "Max value can't be greater than 100",
        });
        setMax(100);
      }
      setScoreFilters([{ min, max }]);
      console.log([{ min, max }]);
    }
  };

  const handleDownload = async () => {
    try {
      // Find selected candidates from the current round
      const selectedCandidates = thisGroup?.rounds
        ?.find((obj) => obj.id === selectedRound?.id)
        ?.candidates?.filter((c: any) => c.checked);

      const candidateIds = selectedCandidates?.map((c: any) => c.candidate_id);

      if (!candidateIds || candidateIds.length === 0) {
        toast({
          variant: "destructive",
          description:
            "Please select at least one candidate to download reports",
        });
        return;
      }

      if (!thisGroup?.id || !selectedRound?.id) {
        toast({
          variant: "destructive",
          description: "Missing group or round information",
        });
        return;
      }

      console.log("Downloading reports for candidate IDs:", candidateIds);

      // Show loading toast
      toast({
        description: "Preparing download... Please wait",
        className:
          "border-blue-200 bg-blue-50 text-blue-900 [&>button]:text-blue-700 [&>button]:hover:text-blue-900",
      });

      // Call the API
      const response = await donwloadAllReport(
        thisGroup.id,
        selectedRound.id,
        candidateIds
      );

      if (!response) {
        throw new Error("Failed to get download response");
      }

      console.log("API Response:", response);

      // Handle the improved API response format
      if (response && response.type === "blob" && response.data) {
        // API returned binary PDF data as blob
        const url = window.URL.createObjectURL(response.data);
        const link = document.createElement("a");
        link.href = url;
        link.download = `reports_${selectedRound.id}_${Date.now()}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);

        toast({
          variant: "success",
          description: "Download completed successfully",
        });
      } else if (response && response.type === "json" && response.data) {
        // API returned JSON response, check for PDF URL or data
        const jsonData = response.data;

        if (jsonData.pdf_url) {
          // If JSON contains a URL, open it in new tab
          window.open(jsonData.pdf_url, "_blank");
          toast({
            description: "Download started successfully",
          });
        } else if (jsonData.pdf_data) {
          // If JSON contains base64 PDF data
          const blob = new Blob([Buffer.from(jsonData.pdf_data, "base64")], {
            type: "application/pdf",
          });
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = `reports_${selectedRound.id}_${Date.now()}.pdf`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);

          toast({
            description: "Download completed successfully",
          });
        } else {
          throw new Error("JSON response doesn't contain PDF URL or data");
        }
      } else {
        // Fallback: If response format is unexpected
        throw new Error(
          "Invalid response format: Expected blob or JSON with PDF data"
        );
      }
    } catch (error: any) {
      console.error("Download error:", error);

      // Specific error handling
      let errorMessage = "Failed to download reports";

      if (error.message.includes("fetch")) {
        errorMessage = "Network error: Please check your connection";
      } else if (error.message.includes("404")) {
        errorMessage = "Reports not found for selected candidates";
      } else if (error.message.includes("403")) {
        errorMessage = "You don't have permission to download these reports";
      } else if (error.message.includes("500")) {
        errorMessage = "Server error: Please try again later";
      } else if (error.message) {
        errorMessage = error.message;
      }

      toast({
        variant: "destructive",
        description: errorMessage,
      });
    }
  };

  useEffect(() => {
    const outsideFiltersClickHanlder = (e: MouseEvent) => {
      if (
        (backdropRef.current &&
          backdropRef.current.contains(e.target as Node)) ||
        (filtersRef.current && !filtersRef.current.contains(e.target as Node))
      ) {
        updateFilterShow(false);
      }
    };
    window.addEventListener("mousedown", outsideFiltersClickHanlder);
    return () => {
      window.removeEventListener("mousedown", outsideFiltersClickHanlder);
    };
  }, [selectedRound, updateFilterShow]);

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
  const goToCallScreening = () => {
    if (selectedRound) {
      router.push(
        `/dashboard/${thisGroup?.id}/${selectedRound?.id}/editAiCall`
      );
    }
  };
  return (
    // search-filter
    <section className="mt-6 flex flex-col justify-between items-stretch gap-4 w-[90vw] max-w-[81rem] relative z-[1]">
      {/* Mobile/Medium: Range Slider and Edit Button Row */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 lg:hidden">
        <div className="flex items-center w-full gap-2">
          {/* <RangeSlider
            rangeTotal={sliderDetails?.totalValue}
            rangeValue={sliderDetails.remainingValue}
            type={sliderDetails?.type}
          /> */}
          <Button className="bg-gradient-to-r flex gap-2 items-center text-white from-[rgba(111,12,211,0.9)] to-[rgb(57,180,191)] py-2 px-3 text-[10px]  rounded-3xl">
            <Hourglass size={15} />
            <div className="flex gap-1 items-center">
              <span> {sliderDetails.remainingValue} </span>
              <span className="whitespace-nowrap">minutes left</span>
            </div>
          </Button>

          {/* Edit button for mobile/medium screens */}
          {selectedRound && selectedRound.round_type && (
            <div className="relative group flex ml-2 max-w-[115px]">
              <Button
                variant="cubic"
                className="text-slate-800 peer border border-slate-800 bg-white w-full active:bg-[#F4F4F5] active:top-[0.18rem] active:left-[0.18rem] "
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
                <p className="text-slate-800 text-xs font-medium font-helvetica-neue leading-tight whitespace-nowrap">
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
          )}
        </div>
      </div>
      {/* Main Content Row */}
      <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-end gap-4 w-full">
        {/* Left side: Search and Filters */}
        <div className="flex flex-col md:flex-row justify-start items-stretch md:items-end gap-4 w-full flex-wrap">
          {/* Search Bar and Options Button Row */}
          <div className="flex items-end gap-2 w-full md:w-auto">
            <div className="flex flex-col gap-2 flex-grow md:flex-grow-0">
              <p className="text-gray-800 heading-6-regular">Search</p>
              <SearchBar
                onSearchChange={onSearchChange}
                placeholder="Candidate name"
                className="bg-white focus-visible:bg-white w-full md:w-[19.5rem] h-9 shadow border border-stone-300 hover:bg-neutral-100 caret-blue-600"
              />
            </div>

            {/* Options Button - Right side of search bar for mobile/medium */}
            {allOptions.length > 0 && (
              <div ref={optionsRef} className="relative lg:hidden">
                <div className="relative inline-block group">
                  <Button
                    onClick={toggleShow}
                    variant="cubic"
                    className="bg-white active:[#F8F8F8] peer active:top-[0.18rem] active:left-[0.18rem] text-slate-800 border border-slate-800 p-2 w-min"
                  >
                    <ChevronDownIcon
                      className={cn(
                        "size-5 transition-all duration-200",
                        showOptions ? "rotate-180" : "rotate-0"
                      )}
                    />
                  </Button>
                  <button
                    className="absolute inset-0 h-9 w-full peer-active:bg-white bg-black border border-slate-800 -z-10 rounded-lg shadow-lg top-[0.25rem] left-[0.25rem] group-hover:top-[0.313rem] group-hover:left-[0.313rem]"
                    id="shadow-button"
                  ></button>
                </div>

                {showOptions && (
                  <div className="absolute right-0 top-[calc(100%+1rem)] flex flex-col py-2 bg-white border border-gray-200 rounded-lg z-[110]">
                    {allOptions.map((obj, i) => (
                      <button
                        onClick={obj.onClick}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                        }}
                        onMouseUp={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          if (obj.onClick) {
                            obj.onClick();
                          }
                        }}
                        key={i}
                        className="w-44 h-12 px-4 py-3.5 justify-start items-center gap-2 inline-flex"
                      >
                        <p
                          className={cn(
                            "text-sm font-normal font-inter leading-tight",
                            obj.textColor ?? "text-slate-800"
                          )}
                        >
                          {obj.text}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Filters Section with Send Button */}
          <div className="flex items-end justify-between gap-2 w-full md:w-auto">
            <div
              ref={filtersRef}
              className="inline-flex justify-start items-center gap-2 relative"
            >
              <button
                onClick={() => toggleFilterShow()}
                className={cn(
                  "w-24 h-9 px-3 py-2.5 bg-white rounded-lg shadow border border-stone-300 justify-between items-center inline-flex",
                  showFilters && "relative z-[100]"
                )}
              >
                <p className="text-neutral-400 heading-6-regular">Filters</p>
                <ChevronDownIcon className="size-5 text-neutral-400" />
              </button>

              {showFilters && (
                <div className="absolute top-[calc(100%+0.5rem)] left-0 right-0 md:right-auto p-4 md:p-6 bg-white rounded-lg border border-gray-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-x-4 w-[calc(100vw-2rem)] sm:w-full md:w-[45rem] max-w-[calc(100vw-2rem)] md:max-w-none z-[100] max-h-[70vh] overflow-y-auto">
                  {allFilters.map((obj, i) => (
                    <div key={i} className="flex gap-x-4">
                      <div className="flex flex-col gap-4 md:gap-6 w-full">
                        <div className="flex justify-between items-center w-full">
                          <p className="caption-12px-md text-black text-xs sm:text-sm">
                            {obj.name}
                          </p>
                          <button onClick={() => clearAllColumnFilters(i)}>
                            <p className="text-blue-400 text-xs font-medium font-inter underline leading-[0.875rem]">
                              Clear all
                            </p>
                          </button>
                        </div>
                        <div className="flex flex-col gap-3">
                          {obj.filters.map((ftr, j) => (
                            <div
                              key={j}
                              className="flex justify-start items-center gap-2.75"
                            >
                              <Checkbox
                                className="size-4 sm:size-5 border-zinc-200 data-[state=checked]:border-blue-500 flex-shrink-0"
                                checkClass="size-4 sm:size-5"
                                onClick={() => {
                                  toggleFilterSelection(i, j);
                                }}
                                checked={ftr.checked}
                              />
                              <p className="text-black sub-13px-md break-words text-xs sm:text-sm">
                                {ftr.label}
                              </p>
                            </div>
                          ))}
                        </div>
                        {allFilters.length - 1 === i && (
                          <div className="flex flex-col gap-2">
                            <div className="w-full h-[0.0625rem] rounded-[0.0625rem] bg-zinc-200" />
                            <div className="flex justify-between items-center w-full mt-2">
                              <p className="caption-12px-md text-black text-xs sm:text-sm">
                                Enter Range
                              </p>
                              <button onClick={clearMinMax}>
                                <p className="text-blue-400 text-xs font-medium font-inter underline leading-[0.875rem]">
                                  Clear all
                                </p>
                              </button>
                            </div>
                            <div className="flex flex-col gap-2 sm:flex-row sm:gap-3.5 justify-start items-stretch sm:items-center relative z-0">
                              <Input
                                placeholder="Min"
                                type="number"
                                className="no-spinner flex-1"
                                min={0}
                                max={max}
                                value={min}
                                onChange={(e) => setMin(Number(e.target.value))}
                              />
                              <div className="hidden sm:block w-3 min-w-3 h-0.5 bg-zinc-200 rounded-lg" />
                              <Input
                                placeholder="Max"
                                type="number"
                                className="no-spinner flex-1"
                                min={min}
                                max={100}
                                value={max}
                                onChange={(e) => setMax(Number(e.target.value))}
                              />
                              <div className="inline-block group relative w-full sm:w-auto">
                                <Button
                                  onClick={handleApplyRangeFilter}
                                  variant="cubic"
                                  className="bg-white peer active:bg-[#F8F8F8] active:top-[0.25rem] active:left-[0.25rem] text-slate-800 border border-slate-800 p-2 w-full sm:w-min"
                                >
                                  <ChevronDownIcon className="size-5 transition-all duration-200 -rotate-90" />
                                </Button>
                                <button
                                  className="absolute inset-0 h-9 w-full peer-active:bg-white bg-black border active:bg-[#5F6B7A] border-black -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                                  id="shadow-button"
                                ></button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      {allFilters.length - 1 === i ? null : (
                        <div className="hidden lg:block w-[0.0625rem] h-full min-h-full bg-gray-200 rounded-sm" />
                      )}
                    </div>
                  ))}
                  <div className="col-span-1 sm:col-span-2 lg:col-span-3 py-3 flex justify-center sm:justify-end w-full">
                    <div className="relative inline-block group w-full sm:w-auto">
                      <Button
                        variant="cubic"
                        onClick={applyFilters}
                        className="relative peer active:bg-[#F8F8F8] active:left-[0.18rem] active:top-[0.18rem] overflow-visible border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white w-full sm:w-auto border text-slate-800"
                      >
                        <span className="absolute inset-0 overflow-hidden">
                          <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                        </span>
                        Apply Filters
                      </Button>
                      <button
                        className="absolute peer-active:bg-white inset-0 h-9 w-full bg-black border border-slate-800 -z-10 rounded-lg shadow-lg top-[0.25rem] left-[0.25rem] group-hover:top-[0.313rem] group-hover:left-[0.313rem]"
                        id="shadow-button"
                      ></button>
                    </div>
                  </div>
                </div>
              )}

              {showFilters && (
                <div
                  ref={backdropRef}
                  className="fixed inset-0 z-[99] bg-black/5"
                />
              )}

              {/* Filter Chips */}
              <div className="flex flex-wrap gap-2">
                {allCheckedFilters.map((obj, i) => (
                  <Cell
                    onCrossClick={() => toggleFilterSelectionChip(obj.i, obj.j)}
                    key={i}
                    text={obj.label}
                    variant="blue"
                  />
                ))}

                {scoreFilters.map((filter, i) => (
                  <Cell
                    onCrossClick={() => setScoreFilters([])}
                    key={i}
                    text={`Score: ${filter.min}% - ${filter.max}%`}
                    variant="blue"
                  />
                ))}
              </div>
            </div>

            {/* Download Button */}
            <div className="flex items-end justify-between gap-2 w-full md:w-auto">
              <div className="inline-flex justify-start items-center gap-2 relative">
                <button
                  onClick={handleDownload}
                  disabled={!atleastOneChecked}
                  className={cn(
                    "w-9 h-9 rounded-lg shadow border flex items-center justify-center transition-all duration-200 bg-white",
                    showFilters && "relative z-[100]",
                    atleastOneChecked
                      ? "border-blue-500 hover:border-blue-600"
                      : "border-stone-300 cursor-not-allowed opacity-60"
                  )}
                  title={
                    atleastOneChecked
                      ? "Download Reports"
                      : "Select candidates to download reports"
                  }
                >
                  <DownloadCloud
                    className={cn(
                      "size-5 transition-colors duration-200",
                      atleastOneChecked
                        ? "text-blue-500 hover:text-blue-600"
                        : "text-neutral-400"
                    )}
                  />
                </button>
              </div>
            </div>

            {/* Send Button - Next to filters for small to medium screens */}
            {atleastOneChecked && (
              <div className="relative inline-block group md:hidden flex-shrink-0">
                <Button
                  variant="cubic"
                  className="relative w-[199px] h-10 active:bg-[#5F6B7A] active:left-[0.18rem] active:top-[0.18rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500 hover:before:translate-x-[220px] bg-slate-800 text-white border border-white overflow-hidden"
                  onClick={
                    isEveryCheckedCandidateFinished
                      ? moveToNextRound
                      : async () => {
                          await sendInterview();
                          setSending((prev: boolean) => !prev);
                        }
                  }
                >
                  <p className="text-white text-sm font-medium font-helvetica-neue leading-tight w-35 py-0.5 flex justify-center items-center">
                    {isEveryCheckedCandidateFinished ? (
                      <>
                        {" "}
                        {movigToNextRound ? "moving..." : "Move to next round"}
                      </>
                    ) : sendInterviewLoading ? (
                      <div className="h-[17.5px] w-[111.26px] flex justify-center items-center">
                        <CustomSpinner />
                      </div>
                    ) : (
                      <span
                        className={`flex items-center gap-1 whitespace-nowrap ${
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
                        {window.innerWidth > 800 &&
                          selectedRound?.round_type === "Assessment" && (
                            <div className="relative group">
                              <Image
                                src={info}
                                alt="Assessment"
                                width={16}
                                height={16}
                                className="cursor-pointer"
                              />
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
                <button
                  className="absolute inset-0 h-10 w-full bg-white border border-slate-800 -z-10 rounded-lg shadow-lg top-[0.25rem] left-[0.25rem] group-hover:top-[0.313rem] group-hover:left-[0.313rem]"
                  id="shadow-button"
                ></button>
              </div>
            )}
          </div>
        </div>

        {/* Right side: Range Slider, Send Button, and Options Button for Large Screens */}
        <div className="hidden lg:flex flex-row items-center gap-2">
          {/* <RangeSlider
            rangeTotal={sliderDetails?.totalValue}
            rangeValue={sliderDetails.remainingValue}
            type={sliderDetails?.type}
          /> */}
          <Button className="bg-gradient-to-r flex gap-2 items-center text-white from-[rgba(111,12,211,0.9)] to-[rgb(57,180,191)] py-2 px-3 text-[10px]  rounded-3xl">
            <Hourglass size={15} />
            <div className="flex gap-1 items-center">
              <span> {sliderDetails.remainingValue} </span>
              <span className="whitespace-nowrap">minutes left</span>
            </div>
          </Button>

          {/* Options Button for large screens */}
          <div ref={optionsRef} className="relative ml-2">
            <div className="relative inline-block group">
              <Button
                onClick={toggleShow}
                variant="cubic"
                className="bg-white active:[#F8F8F8] peer active:top-[0.18rem] active:left-[0.18rem] text-slate-800 border border-slate-800 p-2 w-min"
              >
                <ChevronDownIcon
                  className={cn(
                    "size-5 transition-all duration-200",
                    showOptions ? "rotate-180" : "rotate-0"
                  )}
                />
              </Button>
              <button
                className="absolute inset-0 h-9 w-full peer-active:bg-white bg-black border border-slate-800 -z-10 rounded-lg shadow-lg top-[0.25rem] left-[0.25rem] group-hover:top-[0.313rem] group-hover:left-[0.313rem]"
                id="shadow-button"
              ></button>
            </div>

            {showOptions && (
              <div className="absolute right-0 top-[calc(100%+1rem)] flex flex-col py-2 bg-white border border-gray-200 rounded-lg z-[110]">
                {allOptions.map((obj, i) => (
                  <button
                    onMouseDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    onMouseUp={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (obj.onClick) {
                        obj.onClick();
                      }
                    }}
                    key={i}
                    className="w-44 h-12 px-4 py-3.5 justify-start items-center gap-2 inline-flex"
                  >
                    <p
                      className={cn(
                        "text-sm font-normal font-inter leading-tight",
                        obj.textColor ?? "text-slate-800"
                      )}
                    >
                      {obj.text}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchFilter;
