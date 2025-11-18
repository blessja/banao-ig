// pages/dashboard.js or dashboard.tsx
"use client"; // Ensures this component is client-side
import Button from "@/components/Button/Button";
import { getAllHiring } from "@/services/hiring";
import { setHiringGroups } from "@/store/slices/hiringSlice";
import { MainState } from "@/store/store";
import { CustomLoader, RippleLoader } from "@/svg";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Options from "./components/options";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { useParams, useRouter } from "next/navigation";
import { get } from "http";
import { detail } from "@/services/authentication";
import { openPopup } from "@/store/slices/popupSlice";
import { BookDemo } from "@/components/PopUp/BookDemo";
import { getCookie, setCookie } from "@/lib/cookieHelper";
import InfiniteScroll from "react-infinite-scroll-component";
import TopBar from "./components/topBar";

const Page: React.FC = () => {
  const data = useSelector((state: MainState) => state.hiringSlice);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const pushRouter = useRouter();
  const [credit, setCredit] = useState(0);
  const { groupId } = useParams();
  const [isFreeUser, setIsFreeUser] = useState(false);

  const [pageNo, setPageNo] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);

  const [today, setToday] = useState({ day: 0, month: 0, year: 0 });
  const [dateDetails, setDateDetails] = useState<any>();
  const formatDate = (dateString: string) => {
    const now = new Date();
    let date = new Date(dateString);
    // Convert the date from UTC to IST (UTC +5:30)
    const istOffset = 5.5 * 60 * 60 * 1000;
    date = new Date(date.getTime() + istOffset);
    const isCurrentYear = now.getFullYear() === date.getFullYear();
    const isToday =
      now.getDate() === date.getDate() &&
      now.getMonth() === date.getMonth() &&
      now.getFullYear() === date.getFullYear();
    const isYesterday =
      now.getDate() - date.getDate() === 1 &&
      now.getMonth() === date.getMonth() &&
      now.getFullYear() === date.getFullYear();
    const options: Intl.DateTimeFormatOptions = {
      month: "long",
      day: "numeric",
    };
    if (isToday) {
      return "Created by you today";
    } else if (isYesterday) {
      return "Created by you yesterday";
    } else {
      const formattedDate = date.toLocaleDateString(undefined, options);
      return isCurrentYear
        ? `Created by you on ${formattedDate}`
        : `Created by you on ${formattedDate}, ${date.getFullYear()}`;
    }
  };
  useEffect(() => {
    const getGroupFromSession = sessionStorage?.getItem("hiringGroups");
    const getGroupFromSessionParse =
      getGroupFromSession && getGroupFromSession !== "undefined"
        ? JSON?.parse(getGroupFromSession)
        : [];
    const createdAt = getGroupFromSessionParse?.map((obj: any) => {
      return obj?.created_at;
    });
    const date = createdAt.map((obj: any) => {
      return new Date(obj);
    });
    const dateDetailsTemp =
      date &&
      date.length > 0 &&
      date.map((obj: Date) => {
        return {
          day: obj.getDate(),
          month: obj.getMonth() + 1,
          year: obj.getFullYear(),
        };
      });
    const todayDate = new Date();
    setToday({
      day: todayDate.getDate(),
      month: todayDate.getMonth() + 1,
      year: todayDate.getFullYear(),
    });
    setDateDetails(dateDetailsTemp);
  }, []);

  useEffect(() => {
    const fetchHiringGroups = async () => {
      const hiringGroups = await getAllHiring(1, 10);
      if (hiringGroups) {
        // console.log("setting hiring group", hiringGroups.hiring_group);
        dispatch(setHiringGroups(hiringGroups.hiring_group));
        // dispatch(setHiringGroups([]));
      }
      setLoading(false);
    };
    fetchHiringGroups();
  }, [dispatch]);

  const updateLoading = (arg: boolean) => setLoading(arg);

  const monthToWord = (month: number) => {
    switch (month) {
      case 1:
        return "January";
      case 2:
        return "February";
      case 3:
        return "March";
      case 4:
        return "April";
      case 5:
        return "May";
      case 6:
        return "June";
      case 7:
        return "July";
      case 8:
        return "August";
      case 9:
        return "September";
      case 10:
        return "October";
      case 11:
        return "November";
      case 12:
        return "December";
      default:
        return "";
    }
  };

  const getDateToShow = (i: number) => {
    if (today?.year === dateDetails?.[i]?.year) {
      if (today?.month === dateDetails?.[i]?.month) {
        if (today?.day === dateDetails?.[i]?.day) {
          return "Today";
        } else if (today?.day - dateDetails?.[i]?.day === 1) {
          return "Yesterday";
        } else {
          return `on ${monthToWord(dateDetails?.[i]?.month)} ${
            dateDetails[i].day
          }`;
        }
      } else {
        return `on ${monthToWord(dateDetails?.[i]?.month)} ${
          dateDetails?.[i]?.day
        }`;
      }
    } else {
      return `on ${monthToWord(dateDetails?.[i]?.month)} ${
        dateDetails?.[i]?.day
      } ${dateDetails?.[i]?.year ?? ""}`;
    }
  };

  const getCredit = async () => {
    try {
      const data = await detail();
      setCredit(data.workspace_detail.credit_minutes_left);
      if (data?.workspace_detail?.plan == "Free") {
        setIsFreeUser(true);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const getStatus = (data: any) => {
    let totalInterviewCompleted = 0;
    let totalAssessmentCompleted = 0;
    let totalNotCompleted = 0;
    let totalNotFinished = 0;

    for (let key in data) {
      if (data[key].hasOwnProperty("interview_completed")) {
        totalInterviewCompleted += data[key].interview_completed;
      }
      if (data[key].hasOwnProperty("assessment_completed")) {
        totalAssessmentCompleted += data[key].assessment_completed;
      }
      if (data[key].hasOwnProperty("not_completed")) {
        totalNotCompleted += data[key].not_completed;
      }
      if (data[key].hasOwnProperty("not_finished")) {
        totalNotFinished += data[key].not_finished;
      }
    }

    if (
      totalAssessmentCompleted == 0 &&
      totalInterviewCompleted == 0 &&
      totalNotCompleted == 0 &&
      totalNotFinished == 0
    ) {
      return null;
    }

    return [
      { not_completed: totalNotCompleted },
      { not_finished: totalNotFinished },
      { assessment_completed: totalAssessmentCompleted },
      { interview_completed: totalInterviewCompleted },
    ];
  };
  useEffect(() => {
    getCredit();
  }, []);

  useEffect(() => {
    document.title = "InterviewGod - Dashboard";

    // Update OG title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", "InterviewGod - Dashboard");
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:title");
      meta.content = "InterviewGod - Dashboard";
      document.head.appendChild(meta);
    }
  }, []);

  useEffect(() => {
    const cookieValue = getCookie("isFreeDemoBook");
    const authToken = getCookie("authToken");
    const isBookingSkip = getCookie("isBookingSkip");
    const localEmail = localStorage.getItem("email");

    let isShow = true;

    if (cookieValue) {
      JSON.parse(cookieValue).forEach(
        (item: { email: string; value: boolean }) => {
          if (item.email == localEmail) isShow = false;
        }
      );
    }
    if (isShow) {
      if (
        isFreeUser &&
        data.length == 0 &&
        !loading &&
        !(authToken?.slice(-7) == isBookingSkip)
      ) {
        dispatch(openPopup());
      }
    }
  }, [data, isFreeUser, loading]);
  const fetchMoreHiringGroups = async () => {
    try {
      setLoadingMore(true);
      const nextPage = pageNo + 1;
      const hiringGroups = await getAllHiring(nextPage, 10);

      if (hiringGroups && hiringGroups.hiring_group) {
        dispatch(setHiringGroups([...data, ...hiringGroups.hiring_group]));
        setPageNo(nextPage);
        setHasMore(hiringGroups.hiring_group.length === 10);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error("Error fetching more hiring groups:", error);
      setHasMore(false);
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <>
      <div className="relative flex flex-col w-full px-4 sm:px-8 lg:px-[4.5rem] py-4 sm:py-6 lg:py-8 gap-4 sm:gap-6 2xl:px-[calc(50vw-720px+4.5rem)] font-inter">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 sm:gap-0">
          <p className="text-slate-800 text-xl sm:text-2xl lg:text-[1.75rem] font-bold font-inter leading-tight sm:leading-loose">
            All Hiring groups
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-0">
            <div className="h-9 px-3 sm:px-4 py-2 bg-gradient-to-r from-[#fcf3f3] via-[#f5e2e9] to-[#fffbf0] rounded-[28px] border border-[#ec85f5] inline-flex items-center gap-2 sm:ml-auto sm:mr-6">
              <div className="text-right text-[#152137] text-xs sm:text-[13px] font-bold font-inter leading-none">
                Minute Balance:
              </div>
              <div className="text-right text-[#152137] text-sm font-bold font-['Inter'] leading-tight">
                {credit} minutes
              </div>
            </div>
            {data?.length > 0 && (
              <Link href={"/dashboard/createhiringgroup"}>
                <div className="relative w-full sm:w-auto inline-block group">
                  <Button
                    variant="cubic"
                    className="relative peer active:bg-[#F8F8F8] active:left-[0.18rem] active:top-[0.18rem] overflow-visible py-3.5 border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white w-full sm:max-w-52 border text-slate-800"
                  >
                    <span className="absolute inset-0 overflow-hidden">
                      <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                    </span>
                    <p>Create Hiring Group</p>
                  </Button>
                  <button
                    className="absolute peer-active:bg-white inset-0 h-9 w-full bg-black border border-black -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                    id="shadow-button"
                  ></button>
                </div>
              </Link>
            )}
          </div>
        </div>
        <TopBar />

        {/* Loading State */}
        {loading ? (
          <div className="flex flex-col items-center justify-center pb-16 ">
            <RippleLoader />
            <div className="text-center space-y-2">
              <p className="text-slate-600 text-base font-medium">
                Loading hiring groups...
              </p>
              <p className="text-slate-400 text-sm">
                Please wait while we fetch your data
              </p>
            </div>
          </div>
        ) : (
          /* Content when not loading */
          <>
            {data.length > 0 ? (
              <InfiniteScroll
                dataLength={data.length}
                next={fetchMoreHiringGroups}
                hasMore={hasMore}
                loader={
                  <div className="flex flex-col items-center justify-center py-8 space-y-4">
                    <CustomLoader className="text-blue-600" />
                    <p className="text-slate-500 text-sm font-medium">
                      Loading more groups...
                    </p>
                  </div>
                }
                scrollThreshold={0.8}
              >
                {/* Mobile Card View */}
                <div className="block lg:hidden space-y-4">
                  {data.map((obj, i) => (
                    <div
                      key={i}
                      className="border border-gray-200 rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow duration-200"
                    >
                      <div className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex-1">
                            <Link href={`/dashboard/${obj.id}`}>
                              <p className="text-slate-800 text-sm font-medium mb-1 hover:text-blue-600 transition-colors">
                                <HoverCard>
                                  <HoverCardTrigger>
                                    {obj.group_name}
                                  </HoverCardTrigger>
                                  <HoverCardContent className="h-auto w-full">
                                    {obj.group_name}
                                  </HoverCardContent>
                                </HoverCard>
                              </p>
                            </Link>
                            <p className="text-gray-600 text-xs">
                              {obj.created_at
                                ? formatDate(obj.created_at)
                                : "-"}
                            </p>
                          </div>
                          <Options
                            updateLoading={updateLoading}
                            hiringGroupId={obj.id}
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="space-y-1">
                            <p className="text-gray-500 text-xs">
                              Total Candidates
                            </p>
                            <p className="text-slate-800 text-sm font-semibold">
                              {obj.total_candidates}
                            </p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-gray-500 text-xs">Test Sent</p>
                            <p className="text-slate-800 text-sm font-semibold">
                              {obj.interview_sent + obj.assessment_sent}
                            </p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-gray-500 text-xs">
                              Test Attempted
                            </p>
                            <p className="text-slate-800 text-sm font-semibold">
                              {obj.interview_attempted +
                                obj.assessment_attempted}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <p className="text-gray-500 text-xs">Notifications</p>
                          <div className="flex flex-wrap gap-2">
                            {getStatus(obj.updates) == null ? (
                              <div className="inline-flex px-3 py-1 bg-zinc-100 rounded-2xl justify-start items-center gap-1">
                                <div className="w-2 h-2 bg-zinc-500 rounded-full" />
                                <p className="text-zinc-500 text-xs font-medium font-inter leading-[0.8125rem] whitespace-nowrap">
                                  No Updates
                                </p>
                              </div>
                            ) : (
                              getStatus(obj.updates)?.map((status, index) => {
                                if (status.interview_completed! > 0) {
                                  return (
                                    <div
                                      key={index}
                                      className="inline-flex px-[13px] py-[5px] bg-[#DBE7FF] rounded-2xl justify-start items-center gap-1"
                                    >
                                      <div className="w-2 h-2 bg-[#1B4AEF] rounded-full" />
                                      <p className="text-[#1B4AEF] text-xs font-medium font-inter leading-[0.8125rem] whitespace-nowrap">
                                        {status.interview_completed} New
                                        Interview
                                      </p>
                                    </div>
                                  );
                                }

                                if (status.assessment_completed! > 0) {
                                  return (
                                    <div
                                      key={index}
                                      className="inline-flex px-[13px] py-[5px] bg-[#DBE7FF] rounded-2xl justify-start items-center gap-1"
                                    >
                                      <div className="w-2 h-2 bg-[#1B4AEF] rounded-full" />
                                      <p className="text-[#1B4AEF] text-xs font-medium font-inter leading-[0.8125rem] whitespace-nowrap">
                                        {status.assessment_completed} New
                                        Assessment
                                      </p>
                                    </div>
                                  );
                                }

                                return null;
                              })
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop Table View */}
                <div className="hidden lg:block border border-gray-200 w-full h-full rounded-lg mb-24 overflow-hidden">
                  <table className="table border-collapse w-full">
                    <thead className="border-b border-gray-200 ">
                      <tr>
                        <th className="w-[25.86%] border-r border-gray-200 rounded-tl-lg">
                          <div className="h-14 px-4 flex justify-start items-center rounded-tl-lg">
                            <span className="text-slate-700 font-semibold text-sm">
                              Job Title
                            </span>
                          </div>
                        </th>
                        <th className="w-[21.38%] border-r border-gray-200">
                          <div className="h-14 px-4 flex justify-start items-center">
                            <span className="text-slate-700 font-semibold text-sm">
                              Total Candidates
                            </span>
                          </div>
                        </th>
                        <th className="w-[21.38%] border-r border-gray-200">
                          <div className="h-14 px-4 flex justify-start items-center">
                            <span className="text-slate-700 font-semibold text-sm">
                              Test sent
                            </span>
                          </div>
                        </th>
                        <th className="w-[21.38%] border-r border-gray-200">
                          <div className="h-14 px-4 flex justify-start items-center">
                            <span className="text-slate-700 font-semibold text-sm">
                              Test attempted
                            </span>
                          </div>
                        </th>
                        <th className="w-[21.38%] border-r border-gray-200">
                          <div className="h-14 px-4 flex justify-start items-center">
                            <span className="text-slate-700 font-semibold text-sm">
                              Notification
                            </span>
                          </div>
                        </th>
                        <th className="w-[21.38%]"></th>
                      </tr>
                    </thead>
                    <tbody className="bg-white">
                      {data.map((obj, i) => (
                        <tr
                          className="group hover:bg-gray-50 transition-colors duration-150 "
                          key={i}
                        >
                          <td className="">
                            <div className="w-full h-14 px-4 bg-white group-hover:bg-gray-50 flex-col justify-center items-start gap-1 flex transition-colors">
                              <Link href={`/dashboard/${obj.id}`}>
                                <p className="text-slate-800 text-sm overflow-hidden whitespace-nowrap text-ellipsis w-[16rem] hover:text-blue-600 transition-colors">
                                  <HoverCard>
                                    <HoverCardTrigger>
                                      {obj.group_name}
                                    </HoverCardTrigger>
                                    <HoverCardContent className="h-auto w-full">
                                      {obj.group_name}
                                    </HoverCardContent>
                                  </HoverCard>
                                </p>
                              </Link>
                              <p className="text-gray-600 text-xs">
                                {obj.created_at
                                  ? formatDate(obj.created_at)
                                  : "-"}
                              </p>
                            </div>
                          </td>

                          <td className="">
                            <div className="w-full h-14 px-4 bg-white group-hover:bg-gray-50 flex-col justify-center items-start gap-1 flex transition-colors">
                              <p className="text-slate-800 text-sm font-medium">
                                {obj.total_candidates}
                              </p>
                            </div>
                          </td>

                          <td className="">
                            <div className="w-full h-14 px-4 bg-white group-hover:bg-gray-50 flex-col justify-center items-start gap-1 flex transition-colors">
                              <p className="text-slate-800 text-sm font-medium">
                                {obj.interview_sent + obj.assessment_sent}
                              </p>
                            </div>
                          </td>

                          <td className="">
                            <div className="w-full h-14 px-4 bg-white group-hover:bg-gray-50 flex-col justify-center items-start gap-1 flex transition-colors">
                              <p className="text-slate-800 text-sm font-medium">
                                {obj.interview_attempted +
                                  obj.assessment_attempted}
                              </p>
                            </div>
                          </td>

                          <td className="">
                            <div className="w-full px-4 py-2 bg-white group-hover:bg-gray-50 flex flex-wrap gap-2 items-center transition-colors">
                              {getStatus(obj.updates) == null ? (
                                <div className="inline-flex px-3 py-1 bg-zinc-100 rounded-2xl justify-start items-center gap-1">
                                  <div className="w-2 h-2 bg-zinc-500 rounded-full" />
                                  <p className="text-zinc-500 text-xs font-medium font-inter leading-[0.8125rem] whitespace-nowrap">
                                    No Updates
                                  </p>
                                </div>
                              ) : (
                                getStatus(obj.updates)?.map((status, index) => {
                                  if (status.interview_completed! > 0) {
                                    return (
                                      <div
                                        key={index}
                                        className="inline-flex px-[13px] py-[5px] bg-[#DBE7FF] rounded-2xl justify-start items-center gap-1"
                                      >
                                        <div className="w-2 h-2 bg-[#1B4AEF] rounded-full" />
                                        <p className="text-[#1B4AEF] text-xs font-medium font-inter leading-[0.8125rem] whitespace-nowrap">
                                          {status.interview_completed} New
                                          Interview
                                        </p>
                                      </div>
                                    );
                                  }

                                  if (status.assessment_completed! > 0) {
                                    return (
                                      <div
                                        key={index}
                                        className="inline-flex px-[13px] py-[5px] bg-[#DBE7FF] rounded-2xl justify-start items-center gap-1"
                                      >
                                        <div className="w-2 h-2 bg-[#1B4AEF] rounded-full" />
                                        <p className="text-[#1B4AEF] text-xs font-medium font-inter leading-[0.8125rem] whitespace-nowrap">
                                          {status.assessment_completed} New
                                          Assessment
                                        </p>
                                      </div>
                                    );
                                  }

                                  return null;
                                })
                              )}
                            </div>
                          </td>

                          <td className="transition-opacity ease-in duration-300 opacity-0 group-hover:opacity-100">
                            <Options
                              updateLoading={updateLoading}
                              hiringGroupId={obj.id}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </InfiniteScroll>
            ) : (
              // Empty State
              <div className="flex w-full h-full justify-center items-center py-16 border-t border-gray-200">
                <div className="flex flex-col gap-6 justify-center items-center px-4 text-center max-w-md">
                  {isFreeUser ? (
                    <>
                      <div className="space-y-2">
                        <h6 className="text-slate-800 text-lg font-semibold">
                          No hiring groups yet
                        </h6>
                        <p className="text-slate-600 text-base">
                          Get started by{" "}
                          <Link
                            href={"/dashboard/createhiringgroup"}
                            className="text-blue-600 hover:text-blue-700 underline underline-offset-2"
                          >
                            creating your first hiring group
                          </Link>
                        </p>
                      </div>

                      <div className="space-y-4">
                        <h6 className="text-slate-700 text-base font-medium">
                          Need help getting started?
                        </h6>
                        <Link href={""}>
                          <div className="relative w-full sm:w-auto inline-block group">
                            <Button
                              variant="cubic"
                              className="relative peer active:bg-[#F8F8F8] active:left-[0.18rem] active:top-[0.18rem] overflow-visible py-3.5 border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white w-full sm:max-w-52 border text-slate-800"
                              onClick={() =>
                                window.open(
                                  "https://meetings.hubspot.com/hello-interviewgodai",
                                  "_blank"
                                )
                              }
                            >
                              <span className="absolute inset-0 overflow-hidden">
                                <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                              </span>
                              <p className="whitespace-nowrap">
                                Schedule a free demo
                              </p>
                            </Button>
                            <button
                              className="absolute peer-active:bg-white inset-0 h-9 w-full bg-black border border-black -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                              id="shadow-button"
                            ></button>
                          </div>
                        </Link>
                      </div>
                    </>
                  ) : (
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <h6 className="text-slate-800 text-lg font-semibold">
                          No hiring groups yet
                        </h6>
                        <p className="text-slate-600 text-base">
                          Create your first hiring group to get started
                        </p>
                      </div>

                      <div className="relative w-full sm:w-auto inline-block group">
                        <Button
                          onClick={() =>
                            pushRouter.push("/dashboard/createhiringgroup")
                          }
                          className="relative z-10 active:bg-[#5F6B7A] active:left-[0.18rem] active:top-[0.18rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500 hover:before:translate-x-160 text-sm font-medium w-full bg-slate-800 text-white border border-slate-800 py-3 rounded-md transition-colors"
                          variant="cubic"
                        >
                          <p className="text-sm font-medium font-helvetica-neue leading-tight">
                            Create Hiring Group
                          </p>
                        </Button>
                        <button
                          className="absolute inset-0 h-full w-full bg-white border border-black -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                          id="shadow-button"
                        ></button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
      <BookDemo />
    </>
  );
};

export default Page;