"use client";
import Button from "@/components/Button/Button";
import Pill from "@/components/Button/Pill";
import { Checkbox } from "@/components/ui/checkbox";
import { calculateTimeLeft } from "@/lib/helper";
import linkedIn_logo from "@/assets/dashboard/icons/linkedin.svg";
import naukri_logo from "@/assets/dashboard/icons/naukri.svg";
import {
  Candidate,
  CandidateFromServer,
  HiringGroup,
  Round,
} from "@/lib/interfaces";
import { cn } from "@/lib/utils";
import {
  getAllCandidatesByRound,
  importCandidatesFromPrevRound,
  searchCandidatesInRound,
} from "@/services/candidate";
import { setAllCandidates } from "@/store/slices/hiringSlice";
import { MainState } from "@/store/store";
import { CustomLoader } from "@/svg";
import { ChevronDownIcon, MinusIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import React, { FC, useEffect, useRef, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { useDispatch, useSelector } from "react-redux";
import { Filter } from "../../../../../../constants";
import { useToast } from "@/components/ui/use-toast";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { updateSelectedRound } from "@/store/slices/siteSlice";
const formatDate = (dateString: string) => {
  const now = new Date();
  let date = new Date(dateString);
  // Convert the date from UTC to IST (UTC +5:30)
  const istOffset = 5.5 * 60 * 60 * 1000; // 5.5 hours in milliseconds
  date = new Date(date.getTime() + istOffset); //remove this conversion if not wanted
  // Check if the date is in the current year
  const isCurrentYear = now.getFullYear() === date.getFullYear();
  // Check if the date is today
  const isToday =
    now.getDate() === date.getDate() &&
    now.getMonth() === date.getMonth() &&
    now.getFullYear() === date.getFullYear();
  // Check if the date is yesterday
  const isYesterday =
    now.getDate() - date.getDate() === 1 &&
    now.getMonth() === date.getMonth() &&
    now.getFullYear() === date.getFullYear();
  // Format the date
  const options: Intl.DateTimeFormatOptions = {
    month: "long",
    day: "numeric",
  };
  if (isToday) {
    return "Added today";
  } else if (isYesterday) {
    return "Added yesterday";
  } else {
    const formattedDate = date.toLocaleDateString(undefined, options);
    return isCurrentYear
      ? `Added on ${formattedDate}`
      : `Added on ${formattedDate}, ${date.getFullYear()}`;
  }
};
interface TableProps {
  sending: boolean;
  setSearchStr: React.Dispatch<React.SetStateAction<string>>;
  searchStr: string;
  searchCandidates: boolean;
  setFilterCandidates: React.Dispatch<React.SetStateAction<boolean>>;
  filterCandidates: boolean | undefined;
  allFilters: Filter[];
  selectRound: (round: Round) => void;
  allChecked: boolean | undefined;
  atleastOneChecked: boolean | undefined;
  loadingCandidates: boolean;
  setLoadingCandidates: React.Dispatch<React.SetStateAction<boolean>>;
  selectUnselectAll: () => void | Promise<void>;
  toggleCandidateSelection: (obj: Candidate) => void;
  showAddCandidate: () => void;
  startExcelImport: () => void;
  thisGroup?: HiringGroup | undefined;
  selectedRound: Round | null;
  roundIndex: number;
  updateCandidate?: boolean;
  interviewSentIds: number[];
  selectedRoundNumber: number;
  setSelectedRoundNumber: (value: number) => void;
}
const Table: FC<TableProps> = ({
  sending,
  setSearchStr,
  searchStr,
  searchCandidates,
  setFilterCandidates,
  filterCandidates,
  allFilters,
  allChecked,
  atleastOneChecked,
  loadingCandidates,
  selectRound,
  setLoadingCandidates,
  selectUnselectAll,
  toggleCandidateSelection,
  showAddCandidate,
  startExcelImport,
  // thisGroup,
  roundIndex,
  updateCandidate,
  interviewSentIds,
  selectedRoundNumber,
  setSelectedRoundNumber,
}) => {
  const { groupId } = useParams();
  const allHirings = useSelector((state: MainState) => state.hiringSlice);
  const thisGroup = allHirings.find((obj: any) => obj.id === Number(groupId));

  const { selectedRound } = useSelector((state: MainState) => state.siteSlice);
  const data =
    thisGroup?.rounds?.find((obj) => obj.id === selectedRound?.id)
      ?.candidates || [];
  console.log("data:", data);
  const dispatch = useDispatch();
  const [showImportOptions, setShowImportOptions] = useState<boolean>(false);
  const toggleShowImportOptions = () => setShowImportOptions((prev) => !prev);
  const optionsRef = useRef<HTMLDivElement>(null);
  const [pageNo, setPageNo] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [loadingInitial, setLoadingInitial] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const { toast } = useToast();
  const router = useRouter();
  useEffect(() => {
    const outsideClickHandler = (e: MouseEvent) => {
      if (
        optionsRef.current &&
        !optionsRef.current.contains(e.target as Node)
      ) {
        setShowImportOptions(false);
      }
    };
    window.addEventListener("mousedown", outsideClickHandler);
    return () => {
      window.removeEventListener("mousedown", outsideClickHandler);
    };
  }, []);
  useEffect(() => {
    if (selectedRound?.id === undefined) {
      return;
    }
    setLoadingCandidates(true);
    dispatch(
      setAllCandidates({
        hiringId: thisGroup?.id as number,
        roundId: selectedRound.id,
        candidates: [],
      })
    );
    setPageNo(1);
    setHasMore(true);
    if (searchStr) {
      fetchSearchCandidates();
    } else {
      fetchInitialCandidates();
    }
  }, [
    selectedRound?.id,
    searchStr,
    filterCandidates,
    sending,
    updateCandidate,
    thisGroup?.rounds?.length ?? 0,
  ]);
  const fetchSearchCandidates = async () => {
    try {
      setLoadingCandidates(true);
      const resp = await searchCandidatesInRound(selectedRound!.id as number, {
        search_param: searchStr,
        page_no: 1,
        page_offset: 10,
      });
      if (resp && resp.candidate_details) {
        dispatch(
          setAllCandidates({
            hiringId: thisGroup?.id as number,
            roundId: selectedRound!.id as number,
            candidates: resp.candidate_details.map(
              (obj: CandidateFromServer) => ({ ...obj, checked: false })
            ),
          })
        );
      }
      setLoadingInitial(false);
      setLoadingCandidates(false);
    } catch (error) {
      setLoadingInitial(false);
      setLoadingCandidates(false);
      console.error("Error fetching initial candidates:", error);
    }
  };
  const handleSelectManually = async () => {
    // old code
    // window.location.reload();
    console.log(thisGroup?.rounds);

    if (thisGroup && thisGroup.rounds) {
      // Find the index of the currently selected round.
      const currentIndex = thisGroup?.rounds?.findIndex(
        (round) => round.id === selectedRound?.id
      );

      let targetRound = null;
      let targetIndex = -1;

      if (currentIndex && currentIndex > 0) {
        for (let i = currentIndex - 1; i >= 0; i--) {
          const round = thisGroup.rounds[i];

          let candidates = round.candidates;

          // If candidates for this past round aren't in the state, fetch them.(happens on first load).
          if (!candidates) {
            console.log(
              `Candidates for round "${round.id}" not found. Fetching...`
            );
            try {
              const resp = await getAllCandidatesByRound(round.id!, {});

              if (resp && resp.candidate_details) {
                const fetchedCandidates = resp.candidate_details.map(
                  (obj: any) => ({ ...obj, checked: false })
                );

                // Save the fetched candidates to the Redux store
                dispatch(
                  setAllCandidates({
                    hiringId: thisGroup.id as number,
                    roundId: round.id as number,
                    candidates: fetchedCandidates,
                  })
                );
                candidates = fetchedCandidates;
              }
            } catch (error) {
              console.error(
                `Failed to fetch candidates for round ${round.id}:`,
                error
              );
              continue;
            }
          }
          // Check if this round has at least one candidate with the status "Finished".
          const hasFinishedCandidate = candidates?.some(
            (candidate) => candidate.status === "Finished"
          );
          if (hasFinishedCandidate) {
            targetRound = round;
            targetIndex = i;
            break;
          }
        }
      }
      console.log(targetRound, targetIndex);

      // navigating to target round
      if (targetRound) {
        selectRound(targetRound);
        setSelectedRoundNumber?.(targetIndex);
      } else {
        //We can use this block to disable the option on UI
        console.log("No previous round with a 'Finished' candidate was found.");
        toast({
          variant: "destructive",
          description:
            "No previous round with a 'Finished' candidate was found.",
        });
      }
    }
  };
  const fetchInitialCandidates = async () => {
    try {
      if (!searchStr) {
        const filters = createFilterObject(allFilters);
        for (let filter of allFilters[0].filters) {
          if (filter.checked) {
            filters.status.push(filter.value);
          }
        }
        for (let filter of allFilters[1].filters) {
          if (filter.checked) {
            filters.deadline.push(filter.value);
          }
        }
        const resp = await getAllCandidatesByRound(
          selectedRound!.id as number,
          filters
        );
        if (resp && resp.candidate_details) {
          dispatch(
            setAllCandidates({
              hiringId: thisGroup?.id as number,
              roundId: selectedRound!.id as number,
              candidates: resp.candidate_details.map(
                (obj: CandidateFromServer) => ({ ...obj, checked: false })
              ),
            })
          );
          setPageNo(2);
          setHasMore(resp.candidate_details.length === 10);
        } else {
          setHasMore(false);
        }
      }
    } catch (error) {
      console.error("Error fetching initial candidates:", error);
      setHasMore(false);
    } finally {
      setLoadingCandidates(false);
    }
  };
  // useEffect(() => {
  //   if (selectedRound?.id !== undefined && !searchStr) {
  //     fetchInitialCandidates();
  //   }
  //   if (selectedRound?.id !== undefined && searchStr) {
  //     fetchSearchCandidates();
  //   }
  // }, [selectedRound?.id, filterCandidates, searchCandidates]);

  const fetchMoreCandidates = async () => {
    try {
      if (!searchStr) {
        setLoadingMore(true);
        let filters: any = {
          status: [],
          deadline: [],
          score_range_max: "",
          score_range_min: "",
          page_offset: 10,
        };
        //status
        for (let filter of allFilters[0].filters) {
          if (filter.checked) {
            filters.status.push(filter.value);
          }
        }
        //deadline
        for (let filter of allFilters[1].filters) {
          if (filter.checked) {
            filters.deadline.push(filter.value);
          }
        }
        const resp = await getAllCandidatesByRound(
          selectedRound!.id as number,
          { ...filters, page_no: pageNo }
        );
        if (resp && resp.candidate_details) {
          dispatch(
            setAllCandidates({
              hiringId: thisGroup?.id as number,
              roundId: selectedRound!.id as number,
              candidates: [
                ...data,
                ...resp.candidate_details.map((obj: CandidateFromServer) => ({
                  ...obj,
                  checked: false,
                })),
              ],
            })
          );
          setPageNo(pageNo + 1);
          setHasMore(resp.candidate_details.length === 10);
        }
        setLoadingMore(false);
      }
    } catch (error) {
      setLoadingMore(false);
      console.error("Error fetching more candidates:", error);
    }
  };
  const importCandidatesFromPrev = async (score: number) => {
    try {
      setLoadingInitial(true);
      setLoadingCandidates(true);
      const resp = await importCandidatesFromPrevRound(
        selectedRound!.id as number,
        score
      );
      if (resp && resp.status === "success") {
        toast({
          variant: "success",
          description: resp?.message || "some error occured",
          duration: 3000,
        });
      }
      let filters: any = {
        status: [],
        deadline: [],
        score_range_max: "",
        score_range_min: "",
        page_offset: 10,
      };
      if (resp.status === "error") {
        toast({
          variant: "destructive",
          description:
            resp?.message ?? "error getting candidates from prev round",
        });
      }
      const response = await getAllCandidatesByRound(
        selectedRound!.id as number,
        filters
      );
      if (response && response.candidate_details) {
        dispatch(
          setAllCandidates({
            hiringId: thisGroup?.id as number,
            roundId: selectedRound!.id as number,
            candidates: response.candidate_details.map(
              (obj: CandidateFromServer) => ({ ...obj, checked: false })
            ),
          })
        );
      }
      setPageNo(2);
      setHasMore(response.candidate_details.length === 10);
      setLoadingCandidates(false);
      setLoadingInitial(false);
    } catch (error) {
      setLoadingInitial(false);
      setLoadingCandidates(false);
      console.error("Error importing candidates:", error);
    }
  };
  const createFilterObject = (filtersArray: Filter[]) => {
    return filtersArray.reduce((acc: any, filterItem) => {
      const { name, filters } = filterItem;
      const selectedFilters = filters
        .filter((item) => item.checked)
        .map((item) => item.value);
      if (selectedFilters.length) {
        acc[name.toLowerCase()] = selectedFilters;
      }
      return acc;
    }, {});
  };
  const handleCheckboxClick = (obj: Candidate) => {
    // Handle the checkbox click
    toggleCandidateSelection(obj);
  };
  const handleAllCheckboxClick = () => {
    //   if (notSentFound) {
    //     toast({
    //       variant: "destructive",
    //       title: "Check Once!",
    //       description: "Choose candidates whom you have not sent the link!",
    //       duration: 3000,
    //     });
    //   }
    // }
    //   if (notSentFound) {
    //     toast({
    //       variant: "destructive",
    //       title: "Check Once!",
    //       description: "Choose candidates whom you have not sent the link!",
    //       duration: 3000,
    //     });
    //   }
    // }
    selectUnselectAll();
  };
  const defaultPassOptions = [50, 60, 70, 80, 90];
  const baseUrlSecound = process.env.NEXT_PUBLIC_BASE_URL_SECOND;
  return (
    <section className="max-w-[81rem] h-full bg-white rounded-lg justify-center items-center inline-flex mt-6 w-[90vw] mb-60">
      <div className="border border-gray-200 w-full h-full rounded-lg flex flex-col">
        {/* Single InfiniteScroll wrapper for both desktop and mobile */}
        {data.length > 0 && (
          <InfiniteScroll
            dataLength={data.length}
            next={fetchMoreCandidates}
            hasMore={hasMore}
            loader={
              <div className="flex w-full justify-center items-center py-8 border-t border-gray-200">
                <CustomLoader className="text-blue-600" />
              </div>
            }
            scrollThreshold={0.2}
          >
            {/* Desktop Table View */}
            <div className="w-full overflow-x-auto hidden md:block">
              <table className="table-auto border-collapse w-full min-w-[800px]">
                <thead className="border-b border-gray-200 text-black text-sm font-bold font-inter leading-tight">
                  <tr>
                    <th className="w-[37.65%] border-r border-gray-200 rounded-tl-lg">
                      <div
                        className={cn(
                          "h-14 px-4 bg-white flex justify-start items-center rounded-tl-lg",
                          data.length !== 0 && "pl-5 gap-4"
                        )}
                      >
                        {data.length !== 0 && (
                          <Checkbox
                            className="size-5 border-zinc-200 data-[state=checked]:border-blue-500"
                            checkClass={cn(
                              "size-5 flex-shrink-0",
                              allChecked ? "text-white" : "text-zinc-400"
                            )}
                            onClick={handleAllCheckboxClick}
                            checked={allChecked}
                            Icon={
                              atleastOneChecked && allChecked === false
                                ? MinusIcon
                                : undefined
                            }
                          />
                        )}
                        <p>Candidate</p>
                      </div>
                    </th>
                    <th className="w-[14.197%] border-r border-gray-200">
                      <div className="h-14 px-4 bg-white flex justify-start items-center">
                        Status
                      </div>
                    </th>
                    <th className="w-[15.43%] border-r border-gray-200">
                      <div className="h-14 px-4 bg-white flex justify-start items-center">
                        Deadline
                      </div>
                    </th>
                    <th className="w-[12.34%] bg-white">
                      <div className="h-14 px-4 bg-white flex justify-start items-center">
                        Score out of 100%
                      </div>
                    </th>
                    <th className="w-[15.43%] bg-white">
                      <div className="h-14 px-4 bg-white flex justify-start items-center">
                        Link
                      </div>
                    </th>
                    <th className="bg-white"></th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((obj, i) => (
                    <tr
                      key={i}
                      className={cn(
                        "border-b last-of-type:border-b-0",
                        obj.checked ? "bg-neutral-100" : "bg-white"
                      )}
                    >
                      <td>
                        <div className="flex pl-5 justify-start items-center gap-4">
                          <Checkbox
                            className="size-5 border-zinc-200 data-[state=checked]:border-blue-500 flex-shrink-0"
                            checkClass="size-5"
                            checked={obj.checked}
                            onClick={() => {
                              handleCheckboxClick(obj);
                            }}
                          />
                          <div className="w-full h-18 pr-4 flex-col justify-center items-start gap-1 flex">
                            <p className="text-black sub-13px-md whitespace-nowrap">
                              {obj.name}
                            </p>
                            <p className="text-black sub-12px-md">
                              {obj.created_at
                                ? formatDate(obj.created_at)
                                : "-"}
                            </p>
                          </div>
                          {obj.source &&
                            (obj.source === "Naukri" ? (
                              <Image
                                alt="Naukri logo"
                                width={32}
                                height={32}
                                src={naukri_logo}
                              />
                            ) : obj.source === "LinkedIn" ? (
                              <Image
                                alt="LinkedIn logo"
                                width={32}
                                height={32}
                                src={linkedIn_logo}
                              />
                            ) : null)}
                        </div>
                      </td>
                      <td>
                        <div className="w-full h-18 px-4 flex-col justify-center items-start gap-1 flex">
                          <Pill
                            text={obj?.status}
                            variant={
                              obj.status === "Finished"
                                ? "green"
                                : obj.status === "Not Finished"
                                ? "red"
                                : obj.status === "Sent"
                                ? "blue"
                                : "zinc"
                            }
                          />
                        </div>
                      </td>
                      <td>
                        <div className="w-full h-18 px-4 flex-col justify-center items-start gap-1 flex">
                          <p className="sub-13px-md whitespace-nowrap">
                            {obj?.deadline
                              ? calculateTimeLeft(obj?.deadline)
                              : "-"}
                          </p>
                        </div>
                      </td>
                      <td>
                        <div className="w-full h-18 px-4 flex-col justify-center items-start gap-1 flex">
                          <p className="sub-13px-md whitespace-nowrap">
                            {obj?.score ? obj?.score + "%" : "-"}
                          </p>
                        </div>
                      </td>
                      <td>
                        <div className="w-full h-18 px-4 flex-col justify-center items-start gap-1 flex">
                          {obj.token ? (
                            <Link
                              className="caption-13px-md font-medium text-blue-600 max-w-40 overflow-hidden text-ellipsis whitespace-nowrap"
                              href={
                                obj.status === "Finished"
                                  ? `/dashboard/${thisGroup?.id}/${
                                      selectedRound?.id
                                    }/${
                                      selectedRound?.round_type === "Interview"
                                        ? `interviewReport/${obj?.candidate_id}`
                                        : selectedRound?.round_type ===
                                            "Call Screening" ||
                                          selectedRound?.round_type ===
                                            "CallScreening"
                                        ? `callScreeningReport/${obj?.candidate_id}`
                                        : `assessmentReport/${obj?.candidate_id}`
                                    }`
                                  : selectedRound?.round_type === "Interview"
                                  ? `/interview?token=${obj.token}&email=${obj.email}&name=${obj.name}`
                                  : selectedRound?.round_type ===
                                      "Call Screening" ||
                                    selectedRound?.round_type ===
                                      "CallScreening"
                                  ? `${baseUrlSecound}/initiate-ai-call/${obj.token}`
                                  : `/assessment?token=${obj.token}&email=${obj.email}&name=${obj.name}`
                              }
                              target={
                                (selectedRound?.round_type ===
                                  "Call Screening" ||
                                  selectedRound?.round_type ===
                                    "CallScreening") &&
                                obj.status !== "Finished"
                                  ? "_blank"
                                  : undefined
                              }
                              rel={
                                (selectedRound?.round_type ===
                                  "Call Screening" ||
                                  selectedRound?.round_type ===
                                    "CallScreening") &&
                                obj.status !== "Finished"
                                  ? "noopener noreferrer"
                                  : undefined
                              }
                            >
                              {obj.status === "Finished"
                                ? "View Report"
                                : `${selectedRound?.round_type} Link`}
                            </Link>
                          ) : obj.candidate_id &&
                            interviewSentIds.includes(obj.candidate_id) ? (
                            <span className="caption-13px-md font-medium text-stone-500 max-w-40 overflow-hidden text-ellipsis whitespace-nowrap">
                              Link is being generated...
                            </span>
                          ) : (
                            ""
                          )}
                        </div>
                      </td>
                      <td></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden w-full">
              {/* Mobile Header with Bulk Actions */}
              <div className="sticky top-0 z-1 bg-white border-b border-gray-200 px-4 py-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      className="size-5 border-zinc-200 data-[state=checked]:border-blue-500"
                      checkClass={cn(
                        "size-5 flex-shrink-0",
                        allChecked ? "text-white" : "text-zinc-400"
                      )}
                      onClick={handleAllCheckboxClick}
                      checked={allChecked}
                      Icon={
                        atleastOneChecked && allChecked === false
                          ? MinusIcon
                          : undefined
                      }
                    />
                    <span className="text-sm font-medium text-gray-700">
                      {data.filter((item) => item.checked).length} of{" "}
                      {data.length} selected
                    </span>
                  </div>
                  <div className="text-sm text-gray-500">
                    {data.length} candidates
                  </div>
                </div>
              </div>

              {/* Mobile Cards */}
              <div className="divide-y divide-gray-100">
                {data.map((obj, i) => (
                  <div
                    key={i}
                    className={cn(
                      "p-4 transition-all duration-200 ease-in-out",
                      obj.checked
                        ? "bg-blue-50 border-l-4 border-l-blue-500"
                        : "bg-white hover:bg-gray-50"
                    )}
                  >
                    {/* Card Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="relative flex-shrink-0">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">
                            {obj.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")
                              .substring(0, 2)}
                          </div>
                          {obj.source && (
                            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full border-2 border-white shadow-sm flex items-center justify-center">
                              {obj.source === "Naukri" ? (
                                <Image
                                  alt="Naukri logo"
                                  width={20}
                                  height={20}
                                  src={naukri_logo}
                                  className="rounded-full"
                                />
                              ) : obj.source === "LinkedIn" ? (
                                <Image
                                  alt="LinkedIn logo"
                                  width={20}
                                  height={20}
                                  src={linkedIn_logo}
                                  className="rounded-full"
                                />
                              ) : null}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-base font-semibold text-gray-900 truncate">
                            {obj.name}
                          </h3>
                          <p className="text-sm text-gray-500 mt-0.5">
                            {obj.created_at
                              ? formatDate(obj.created_at)
                              : "No date"}
                          </p>
                        </div>
                      </div>
                      <Checkbox
                        className="size-5 border-zinc-200 data-[state=checked]:border-blue-500 flex-shrink-0 mt-1"
                        checkClass="size-5"
                        checked={obj.checked}
                        onClick={() => {
                          handleCheckboxClick(obj);
                        }}
                      />
                    </div>

                    {/* Card Content Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="space-y-1">
                        <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                          Status
                        </div>
                        <Pill
                          text={obj?.status}
                          variant={
                            obj.status === "Finished"
                              ? "green"
                              : obj.status === "Not Finished"
                              ? "red"
                              : obj.status === "Sent"
                              ? "blue"
                              : "zinc"
                          }
                        />
                      </div>
                      <div className="space-y-1">
                        <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                          Score
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-900">
                            {obj?.score ? obj?.score + "%" : "-"}
                          </span>
                          {obj?.score && (
                            <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-16">
                              <div
                                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${obj.score}%` }}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Deadline and Link Row */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        <span className="font-medium">
                          {obj?.deadline
                            ? calculateTimeLeft(obj?.deadline)
                            : "No deadline"}
                        </span>
                      </div>

                      {obj.token ? (
                        <Link
                          className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
                          href={
                            obj.status === "Finished"
                              ? `/dashboard/${thisGroup?.id}/${
                                  selectedRound?.id
                                }/${
                                  selectedRound?.round_type === "Interview"
                                    ? `interviewReport/${obj?.candidate_id}`
                                    : selectedRound?.round_type ===
                                        "Call Screening" ||
                                      selectedRound?.round_type ===
                                        "CallScreening"
                                    ? `callScreeningReport/${obj?.candidate_id}`
                                    : `assessmentReport/${obj?.candidate_id}`
                                }`
                              : selectedRound?.round_type === "Interview"
                              ? `/interview?token=${obj.token}&email=${obj.email}&name=${obj.name}`
                              : selectedRound?.round_type ===
                                  "Call Screening" ||
                                selectedRound?.round_type === "CallScreening"
                              ? `${baseUrlSecound}/initiate-ai-call/${obj.token}`
                              : `/assessment?token=${obj.token}&email=${obj.email}&name=${obj.name}`
                          }
                          target={
                            (selectedRound?.round_type === "Call Screening" ||
                              selectedRound?.round_type === "CallScreening") &&
                            obj.status !== "Finished"
                              ? "_blank"
                              : undefined
                          }
                          rel={
                            (selectedRound?.round_type === "Call Screening" ||
                              selectedRound?.round_type === "CallScreening") &&
                            obj.status !== "Finished"
                              ? "noopener noreferrer"
                              : undefined
                          }
                        >
                          <span>
                            {obj.status === "Finished"
                              ? "View Report"
                              : "Start Assessment"}
                          </span>
                          <svg
                            className="w-3 h-3"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </Link>
                      ) : obj.candidate_id &&
                        interviewSentIds.includes(obj.candidate_id) ? (
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-stone-500">
                          <svg
                            className="w-3 h-3 animate-spin"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          <span>Link is being generated...</span>
                        </span>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </InfiniteScroll>
        )}

        {/* Single Loading/Empty State */}
        <div className="flex-grow">
          {loadingCandidates && data.length === 0 ? (
            <div className="flex w-full h-full justify-center items-center pt-14 pb-[4.5rem] border-t border-gray-200 relative z-[0]">
              <div className="flex flex-col items-center gap-3">
                <p className="text-sm font-medium text-gray-600">
                  Importing candidates...
                </p>
                <CustomLoader className="text-blue-600" />
              </div>
            </div>
          ) : data.length === 0 && !loadingCandidates ? (
            <div className="flex w-full h-full justify-center items-center pt-14 pb-[4.5rem] border-t border-gray-200 relative z-[0]">
              <div className="flex flex-col gap-6 justify-center items-center text-center px-4 max-w-md">
                {/* Enhanced Empty State Icon */}
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-10 h-10 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-900">
                    No candidates yet
                  </h3>
                  <p className="text-gray-600">
                    Add candidates{" "}
                    {selectedRound?.round_type === "Assessment"
                      ? "to assessment"
                      : selectedRound?.round_type === "Call Screening" ||
                        "CallScreening"
                      ? "for AI Call Screening"
                      : "for interview"}
                    .
                  </p>
                </div>

                {/* Enhanced Action Buttons */}
                {roundIndex === 0 ? (
                  <div className="flex flex-col sm:flex-row justify-center items-center gap-4 w-full">
                    <div className="relative group inline-block w-full sm:w-auto">
                      <Button
                        onClick={startExcelImport}
                        className="w-full relative active:bg-[#5F6B7A] active:left-[0.10rem] active:top-[0.10rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500 hover:before:translate-x-105 text-white bg-slate-800"
                        variant="cubic"
                      >
                        <p className="text-sm font-medium font-helvetica-neue leading-tight min-w-max">
                          Import from Excel
                        </p>
                      </Button>
                      <button
                        className="absolute inset-0 h-9 w-full bg-white border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                        id="shadow-button"
                      ></button>
                    </div>
                    <div className="relative inline-block group w-full sm:w-auto">
                      <Button
                        variant="cubic"
                        onClick={showAddCandidate}
                        className="w-full whitespace-nowrap relative peer active:bg-[#F8F8F8] active:left-[0.10rem] active:top-[0.10rem] overflow-visible border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white border text-slate-800"
                      >
                        <span className="absolute inset-0 overflow-hidden">
                          <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                        </span>
                        New Candidate
                      </Button>
                      <button
                        className="absolute inset-0 h-9 w-full peer-active:bg-white bg-black border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                        id="shadow-button"
                      ></button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-4 w-full">
                    <div className="relative flex-1" ref={optionsRef}>
                      <div className="relative inline-block group w-full">
                        <Button
                          onClick={toggleShowImportOptions}
                          className="w-full relative active:bg-[#5F6B7A] active:left-[0.10rem] active:top-[0.10rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500 hover:before:translate-x-105 text-white bg-slate-800"
                          variant="cubic"
                        >
                          <div className="flex justify-center items-center gap-2">
                            <p className="text-sm font-medium font-helvetica-neue leading-tight min-w-max">
                              Import from previous round
                            </p>
                            <ChevronDownIcon className="size-4 text-white" />
                          </div>
                        </Button>
                        <button
                          className="absolute inset-0 h-9 w-full bg-white border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                          id="shadow-button"
                        ></button>
                      </div>
                      {showImportOptions && (
                        <div className="absolute left-0 top-[calc(100%+0.5rem)] flex flex-col py-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 min-w-full">
                          <button className="w-full px-4 py-3 justify-start items-center gap-2 inline-flex hover:bg-indigo-50 group">
                            <div className="flex justify-start items-center gap-2">
                              <p className="text-sm font-normal font-inter leading-tight text-slate-800">
                                Passed candidates
                              </p>
                              <ChevronDownIcon className="text-slate-900 -rotate-90 size-4" />
                            </div>
                            <div className="absolute left-[calc(100%+0.125rem)] top-0 hidden group-hover:flex flex-col py-2 bg-white border border-gray-200 rounded-lg shadow-lg">
                              {defaultPassOptions.map((num) => (
                                <button
                                  key={num}
                                  onClick={() => importCandidatesFromPrev(num)}
                                  className="w-44 px-4 py-3 justify-start items-center gap-2 inline-flex hover:bg-indigo-50 whitespace-nowrap"
                                >
                                  <p className="text-sm font-normal font-inter leading-tight text-slate-800">
                                    All above {num}%
                                  </p>
                                </button>
                              ))}
                            </div>
                          </button>
                          <button
                            onClick={handleSelectManually}
                            className="w-full px-4 py-3 justify-start items-center gap-2 inline-flex hover:bg-indigo-50"
                          >
                            <p className="text-sm font-normal font-inter leading-tight text-slate-800">
                              Select manually
                            </p>
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="relative inline-block group flex-1">
                      <Button
                        variant="cubic"
                        onClick={showAddCandidate}
                        className="w-full whitespace-nowrap relative peer active:bg-[#F8F8F8] active:left-[0.10rem] active:top-[0.10rem] overflow-visible border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white border text-slate-800"
                      >
                        <span className="absolute inset-0 overflow-hidden">
                          <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                        </span>
                        New Candidate
                      </Button>
                      <button
                        className="absolute inset-0 h-9 w-full peer-active:bg-white bg-black border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                        id="shadow-button"
                      ></button>
                    </div>
                  </div>
                )}

                {roundIndex > 0 && (
                  <button
                    onClick={startExcelImport}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium underline transition-colors"
                  >
                    Import from Excel
                  </button>
                )}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default Table;
