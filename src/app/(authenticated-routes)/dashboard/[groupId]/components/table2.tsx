"use client";

import Button from "@/components/Button/Button";
import { ChevronDownIcon, MinusIcon } from "@heroicons/react/24/outline";
import React, { FC, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Checkbox } from "@/components/ui/checkbox";
import Pill from "@/components/Button/Pill";
import { CustomLoader } from "@/svg";
import {
  Candidate,
  CandidateFromServer,
  HiringGroup,
  Round,
} from "@/lib/interfaces";
import { getAllCandidatesByRound } from "@/services/candidate";
import { useDispatch, useSelector } from "react-redux";
import { MainState } from "@/store/store";
import { setAllCandidates } from "@/store/slices/hiringSlice";
import { calculateTimeLeft } from "@/lib/helper";
import { Filter, initialFilters } from "../../../../../../constants";
import { AnyNode } from "postcss";
import InfiniteScroll from "react-infinite-scroll-component";

interface tableProps {
  setFilterCandidates: React.Dispatch<React.SetStateAction<boolean>>;
  filterCandidates: boolean | undefined;
  allFilters: Filter[];
  allChecked: boolean | undefined;
  atleastOneChecked: boolean | undefined;
  loadingCandidates: boolean;
  setLoadingCandidates: React.Dispatch<React.SetStateAction<boolean>>;
  selectUnselectAll: () => void | Promise<void>;
  toggleCandidateSelection: (obj: Candidate) => void;
  showAddCandidate: () => void;
  startExcelImport: () => void;
  thisGroup: HiringGroup | undefined;
  selectedRound: Round | null;
  roundIndex: number;
}

const Table: FC<tableProps> = ({
  setFilterCandidates,
  filterCandidates,
  allFilters,
  allChecked,
  atleastOneChecked,
  loadingCandidates,
  setLoadingCandidates,
  selectUnselectAll,
  toggleCandidateSelection,
  showAddCandidate,
  startExcelImport,
  thisGroup,
  roundIndex,
}) => {
  const token = useSelector((state: MainState) => state.authSlice.token);
  const { selectedRound } = useSelector((state: MainState) => state.siteSlice);
  const data =
    thisGroup?.rounds?.find((obj) => obj.id === selectedRound?.id)
      ?.candidates || [];
  const dispatch = useDispatch();
  const [showImportOptions, setShowImportOptions] = useState<boolean>(false);
  const toggleShowImportOptions = () => setShowImportOptions((prev) => !prev);
  const optionsRef = useRef<HTMLDivElement>(null);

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
    const createFilterObject = (
      array: {
        parent: string;
        label: string;
        value: string | number;
        checked: boolean;
      }[]
    ) => {
      return array.reduce(
        (acc, item) => {
          if (item.checked) {
            if (!acc[item.parent]) {
              acc[item.parent] = [];
            }
            acc[item.parent].push(item.value);
          }
          return acc;
        },
        {} as {
          [key: string]: (string | number)[];
        }
      );
    };

    let filters: any = {
      status: [],
      deadline: [],
      score_range_max: "",
      score_range_min: "",
      page_no: 1,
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
    //score
    // for (let filter of allFilters[2].filters) {
    // 	if (filter.checked) {
    // 		filters.status.push(filter.value);
    // 	}
    // }

    if (selectedRound?.id !== undefined) {
      const fetchCandidates = async () => {
        try {
          setLoadingCandidates(true);
          const resp = await getAllCandidatesByRound(
            selectedRound.id as number,
            filters
          );
          if (resp && resp.candidate_details) {
            dispatch(
              setAllCandidates({
                hiringId: thisGroup?.id as number,
                roundId: selectedRound.id as number,
                candidates: resp.candidate_details.map(
                  (obj: CandidateFromServer) => ({ ...obj, checked: false })
                ),
              })
            );
          }
          setLoadingCandidates(false);
        } catch (error) {
          setLoadingCandidates(false);
        }
      };
      fetchCandidates();
    }
  }, [
    selectedRound?.id,
    token,
    filterCandidates,
    allFilters,
    dispatch,
    setLoadingCandidates,
    thisGroup?.id,
  ]);

  const defaultPassOptions = [50, 60, 70, 80, 90];
  return (
    <section className="max-w-[81rem] h-full bg-white rounded-lg justify-center items-center inline-flex mt-6 w-[90vw] mb-60">
      <div className="border border-gray-200 w-full h-full rounded-lg">
        <table className="table border-collapse w-full">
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
                        "size-5",
                        allChecked ? "text-white" : "text-zinc-400"
                      )}
                      onClick={selectUnselectAll}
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
            {loadingCandidates
              ? null
              : data.map((obj, i) => (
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
                          className="size-5 border-zinc-200 data-[state=checked]:border-blue-500"
                          checkClass="size-5"
                          checked={obj.checked}
                          onChange={() => {}}
                          onClick={() => {
                            toggleCandidateSelection(obj);
                          }}
                        />
                        <div className="w-full h-18 pr-4 flex-col justify-center items-start gap-1 flex">
                          <Link
                            href={`/dashboard/${thisGroup?.id}/${
                              thisGroup?.group_name
                            }/${
                              selectedRound?.round_type === "Interview"
                                ? `interviewReport/${selectedRound.id}/${obj.candidate_id}`
                                : "assessmentReport"
                            }`}
                            className="text-black sub-13px-md cursor-pointer"
                          >
                            {obj.name}
                          </Link>
                          <p className="text-black sub-12px-md">
                            Created by you today
                          </p>
                        </div>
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
                        <p className="sub-13px-md">
                          {obj?.deadline
                            ? calculateTimeLeft(obj?.deadline)
                            : "-"}
                        </p>
                      </div>
                    </td>
                    <td>
                      <div className="w-full h-18 px-4 flex-col justify-center items-start gap-1 flex">
                        <p className="sub-13px-md">
                          {obj?.score ? obj?.score + "%" : "-"}
                        </p>
                      </div>
                    </td>
                    <td>
                      <div className="w-full h-18 px-4 flex-col justify-center items-start gap-1 flex">
                        {obj.token ? (
                          <Link
                            className="caption-13px-md font-medium text-blue-600 max-w-40 overflow-hidden text-ellipsis whitespace-nowrap"
                            href={`/interview/${obj.token}`}
                          >
                            {obj.status === "Finished"
                              ? "View Report"
                              : obj.token}
                          </Link>
                        ) : (
                          "-"
                        )}
                      </div>
                    </td>
                    <td></td>
                  </tr>
                ))}
          </tbody>
        </table>
        {loadingCandidates
          ? null
          : data.length === 0 && (
              <div className="flex w-full h-full justify-center items-center pt-14 pb-[4.5rem] border-t border-gray-200 relative z-[0]">
                <div className="flex flex-col gap-4 justify-center items-center">
                  <p className="text-slate-800 text-base font-normal font-inter leading-normal">
                    Add candidates{" "}
                    {selectedRound?.round_type === "Assessment"
                      ? "to assess"
                      : "for interview"}
                    .
                  </p>
                  {roundIndex === 0 ? (
                    <div className="flex justify-center items-center gap-4">
                      <div className="relative inline-block group">
                        <Button
                          onClick={startExcelImport}
                          className=" relative active:bg-[#5F6B7A] active:left-[0.18rem]  active:top-[0.18rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-105 text-white bg-slate-800"
                          variant="cubic"
                        >
                          <p className="text-sm font-medium font-helvetica-neue leading-tight min-w-max">
                            Import from excel
                          </p>
                        </Button>
                        <button
                          className="absolute inset-0 h-9 w-full peer-active:bg-white bg-white border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                          id="shadow-button"
                        ></button>
                      </div>
                      <div className="inline-block relative group">
                        <Button
                          variant="cubic"
                          onClick={showAddCandidate}
                          className="relative active:bg-[#F8F8F8] active:left-[0.18rem]  active:top-[0.18rem] overflow-visible border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white border text-slate-800 "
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
                    <div className="grid grid-cols-2 gap-4">
                      <div className="relative" ref={optionsRef}>
                        <div className="relative inline-block group">
                          <Button
                            onClick={toggleShowImportOptions}
                            className=" relative active:bg-[#5F6B7A] active:left-[0.18rem]  active:top-[0.18rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-105 text-white bg-slate-800"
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
                            className="absolute inset-0 h-9 w-full  bg-white border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                            id="shadow-button"
                          ></button>
                        </div>
                        {showImportOptions && (
                          <div className="absolute left-0 top-[calc(100%+0.5rem)] flex flex-col py-2 bg-white border border-gray-200 rounded-lg">
                            <button className="w-44 h-12 px-4 py-3.5 justify-start items-center gap-2 inline-flex hover:bg-indigo-50 group">
                              <div className="flex justify-start items-center gap-2">
                                <p
                                  className={
                                    "text-sm font-normal font-inter leading-tight text-slate-800"
                                  }
                                >
                                  Passed candidates
                                </p>
                                <ChevronDownIcon className="text-slate-900 -rotate-90 size-4" />
                              </div>
                              <div className="absolute left-[calc(100%+0.125rem)] top-0 hidden group-hover:flex flex-col py-2 bg-white border border-gray-200 rounded-lg">
                                {defaultPassOptions.map((num) => (
                                  <button
                                    key={num}
                                    className="w-44 h-12 px-4 py-3.5 justify-start items-center gap-2 inline-flex hover:bg-indigo-50"
                                  >
                                    <p
                                      className={
                                        "text-sm font-normal font-inter leading-tight text-slate-800"
                                      }
                                    >
                                      All above {num}%
                                    </p>
                                  </button>
                                ))}
                              </div>
                            </button>
                            <button className="w-44 h-12 px-4 py-3.5 justify-start items-center gap-2 inline-flex hover:bg-indigo-50">
                              <p
                                className={
                                  "text-sm font-normal font-inter leading-tight text-slate-800"
                                }
                              >
                                Select manually
                              </p>
                            </button>
                          </div>
                        )}
                      </div>
                      <div className="relative inline-block group">
                        <Button
                          onClick={showAddCandidate}
                          className="text-slate-800 peer bg-white border-slate-800 border"
                          variant="cubic"
                        >
                          <p className="text-sm font-medium font-helvetica-neue leading-tight">
                            New Candidate
                          </p>
                        </Button>
                        <button
                          className="absolute inset-0 h-9 w-full peer-active:bg-white bg-black border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                          id="shadow-button"
                        ></button>
                      </div>
                    </div>
                  )}
                  {roundIndex > 0 && (
                    <p
                      onClick={startExcelImport}
                      className="text-slate-800 mt-6 cursor-pointer text-sm font-medium font-helvetica-neue text-center underline leading-tight"
                    >
                      Import from excel
                    </p>
                  )}
                </div>
              </div>
            )}
        {loadingCandidates && (
          <div className="flex w-full h-full justify-center items-center pt-14 pb-[4.5rem] border-t border-gray-200 relative z-[0]">
            <div className="flex flex-col gap-4 justify-center items-center">
              <p className="text-slate-800 text-base font-normal font-inter leading-normal">
                Importing candidates.
              </p>
              <div className="flex justify-center items-center">
                <CustomLoader className="text-blue-600" />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Table;

/////////////////////////////////////////////////////////////////////////////