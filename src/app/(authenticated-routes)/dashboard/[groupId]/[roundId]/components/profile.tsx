import React, { useState } from "react";
import Score from "./score";
import { Separator } from "@/components/ui/separator";
import Button from "@/components/Button/Button";
import MoveNextRound from "./moveNextRound";
import Link from "next/link";
import { CustomLoader } from "@/svg";
import { useToast } from "@/components/ui/use-toast";
import { usePathname } from "next/navigation";
import axios from "axios";
import { moveCandidateToNextRoundAPI } from "@/services/candidate";
import CandidateReport from "@/app/(authenticated-routes)/dashboard/[groupId]/[roundId]/interviewReport/[candidateId]/components/downloadReport/downloadReport";
import DownloadReportAi from "../callScreeningReport/components/downloadReport";

interface ProfileProps {
  user: any;
  interview?: boolean;
  score: number;
  candidateId: number;
  roundId: number;
  isLoading?: boolean; // Add loading prop
  downloadData?: any;
}

function formatDate(inputDate: any) {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const dateParts = inputDate?.split("-");
  const year = dateParts ? dateParts[0] : "";
  const month = dateParts ? months[parseInt(dateParts[1], 10) - 1] : "";
  const day = dateParts ? parseInt(dateParts[2], 10) : "";

  return `${day} ${month}, ${year}`;
}

function formatDateTime(inputDateTime: any) {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  // Extract date part from the input date-time string
  const datePart = inputDateTime?.split(" ")[0];

  // Split the date part into year, month, and day
  const dateParts = datePart?.split("-");
  const year = dateParts ? dateParts[0] : "";
  const month = dateParts ? months[parseInt(dateParts[1], 10) - 1] : "";
  const day = dateParts ? parseInt(dateParts[2], 10) : "";

  return `${day} ${month}, ${year}`;
}

function convertTime(timeString: any) {
  const timeParts = timeString?.split(":");
  const hours = timeParts ? parseInt(timeParts[0], 10) : 0;
  const minutes = timeParts ? parseInt(timeParts[1], 10) : 0;
  const seconds = timeParts ? Math.floor(parseFloat(timeParts[2])) : 0;

  // Convert hours to minutes and add to the total minutes
  const totalMinutes = hours * 60 + minutes;

  // Construct the formatted time string
  let formattedTime = "";
  if (totalMinutes > 0) {
    formattedTime += `${totalMinutes} mins, `;
  }
  formattedTime += `${seconds} sec`;

  return formattedTime;
}

// Shimmer component
const Shimmer: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div
    className={`animate-pulse bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%] rounded ${className}`}
  >
    <div className="invisible">.</div>
  </div>
);

// Shimmer loading component that matches the actual UI structure
const ProfileSkeleton: React.FC = () => (
  <div className="flex flex-col gap-4 rounded-md shadow-sm border p-4">
    <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
      <div className="flex flex-col gap-2">
        <Shimmer className="h-8 w-48" />
        <div className="flex gap-4 items-center">
          <Shimmer className="h-4 w-32" />
        </div>
      </div>
      <div>
        <Shimmer className="h-16 w-16 rounded-full" />
      </div>
    </header>
    <Separator />
    <main className="flex flex-col gap-2">
      {/* Email row */}
      <div className="grid grid-cols-12 gap-2">
        <Shimmer className="h-4 w-12 col-span-12 sm:col-span-4" />
        <Shimmer className="h-4 w-40 col-span-12 sm:col-span-8" />
      </div>

      {/* Test row */}
      <div className="grid grid-cols-12 gap-2">
        <Shimmer className="h-4 w-8 col-span-12 sm:col-span-4" />
        <Shimmer className="h-4 w-32 col-span-12 sm:col-span-8" />
      </div>

      {/* Role row */}
      <div className="grid grid-cols-12 gap-2">
        <Shimmer className="h-4 w-8 col-span-12 sm:col-span-4" />
        <Shimmer className="h-4 w-36 col-span-12 sm:col-span-8" />
      </div>

      {/* HR row */}
      <div className="grid grid-cols-12 gap-2">
        <Shimmer className="h-4 w-6 col-span-12 sm:col-span-4" />
        <Shimmer className="h-4 w-28 col-span-12 sm:col-span-8" />
      </div>

      {/* Sent Date row */}
      <div className="grid grid-cols-12 gap-2">
        <Shimmer className="h-4 w-20 col-span-12 sm:col-span-4" />
        <Shimmer className="h-4 w-24 col-span-12 sm:col-span-8" />
      </div>

      {/* Complete Date row */}
      <div className="grid grid-cols-12 gap-2">
        <Shimmer className="h-4 w-24 col-span-12 sm:col-span-4" />
        <Shimmer className="h-4 w-24 col-span-12 sm:col-span-8" />
      </div>

      {/* Time Taken row */}
      <div className="grid grid-cols-12 gap-2">
        <Shimmer className="h-4 w-20 col-span-12 sm:col-span-4" />
        <Shimmer className="h-4 w-20 col-span-12 sm:col-span-8" />
      </div>

      {/* Experience row */}
      <div className="grid grid-cols-12 gap-2">
        <Shimmer className="h-4 w-20 col-span-12 sm:col-span-4" />
        <Shimmer className="h-4 w-16 col-span-12 sm:col-span-8" />
      </div>

      {/* Buttons */}
      <div className="mt-4">
        <Shimmer className="h-12 w-full rounded-lg" />
      </div>

      <div className="mt-2">
        <Shimmer className="h-12 w-full rounded-lg" />
      </div>

      <div className="mt-2">
        <Shimmer className="h-12 w-full rounded-lg" />
      </div>
    </main>
  </div>
);

const Profile: React.FC<ProfileProps> = ({
  user,
  interview,
  score,
  candidateId,
  roundId,
  isLoading = false, // Default to false
  downloadData,
}) => {
  // Move hooks to the top level - BEFORE any conditional returns
  const [loader, setLoader] = useState({ videoUrl: false });
  const { toast } = useToast();
  const pathname = usePathname();

  // Check if it's a call screening report or assessment report
  const isCallScreeningReport = pathname.includes("callScreeningReport");
  const isAssessmentReport = pathname.includes("assessmentReport");

  // Show shimmer skeleton while loading - put this check AFTER hooks
  if (isLoading) {
    return <ProfileSkeleton />;
  }

  const handleGetVideoUrl = async () => {
    setLoader((prev) => ({ ...prev, videoUrl: true }));
    try {
      // Check if we're in the callScreeningReport route
      const isCallScreeningReport = pathname.includes("callScreeningReport");
      const typeParam = isCallScreeningReport ? "&type=call_screening" : "";

      let response = await axios(
        `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/presigned-url?object_name=${user?.final_video_url}${typeParam}`
      );
      console.log(response);

      setLoader((prev) => ({ ...prev, videoUrl: false }));
      window.open(response.data.presigned_url.url, "_blank");
    } catch (error) {
      console.log("Error in fetching video", error);
      setLoader((prev) => ({ ...prev, videoUrl: false }));
      toast({
        variant: "destructive",
        description: "Error in fetching video",
      });
    }
  };

  async function handleMove() {
    const response = await moveCandidateToNextRoundAPI(roundId, [candidateId]);

    if (response.status == "success") {
      toast({
        variant: "success",
        description: response.message,
      });
    } else {
      toast({
        variant: "destructive",
        description: response.message,
      });
    }
  }
  return (
    <div className="flex flex-col gap-4 rounded-md shadow-sm border p-4">
      <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
        <div className="flex flex-col">
          <p className="text-2xl font-bold">{user?.name}</p>
          <div className="flex gap-4 items-center">
            {/* <p className="text-gray-500">{user.company}</p> */}
            {/* <p className=" text-gray-500">{user.location}</p> */}
          </div>
        </div>
        <div>
          <Score completeness={score} />
        </div>
      </header>
      <Separator />
      <main className="flex flex-col gap-2">
        <div className="grid grid-cols-12 gap-2">
          <p className="text-sm text-gray-500 col-span-12 sm:col-span-4 capitalize">
            Email
          </p>
          <p className="text-sm col-span-12 sm:col-span-8 break-all">
            {user?.email}
          </p>
        </div>
        <div className="grid grid-cols-12 gap-2">
          <p className="text-sm text-gray-500 col-span-12 sm:col-span-4 capitalize">
            Test
          </p>
          <p className="text-sm col-span-12 sm:col-span-8">{user?.test_name}</p>
        </div>
        <div className="grid grid-cols-12 gap-2">
          <p className="text-sm text-gray-500 col-span-12 sm:col-span-4 capitalize">
            Role
          </p>
          <p className="text-sm col-span-12 sm:col-span-8">{user?.role_name}</p>
        </div>
        <div className="grid grid-cols-12 gap-2">
          <p className="text-sm text-gray-500 col-span-12 sm:col-span-4 capitalize">
            Hr
          </p>
          <p className="text-sm col-span-12 sm:col-span-8">
            {user?.invited_by}
          </p>
        </div>
        <div className="grid grid-cols-12 gap-2">
          <p className="text-sm text-gray-500 col-span-12 sm:col-span-4 capitalize">
            Sent Date
          </p>
          <p className="text-sm col-span-12 sm:col-span-8">
            {formatDate(user?.interview_sent)}
          </p>
        </div>
        <div className="grid grid-cols-12 gap-2">
          <p className="text-sm text-gray-500 col-span-12 sm:col-span-4 capitalize">
            Complete Date
          </p>
          <p className="text-sm col-span-12 sm:col-span-8">
            {formatDateTime(user?.interview_completed)}
          </p>
        </div>
        {!isCallScreeningReport && (
          <div className="grid grid-cols-12 gap-2">
            <p className="text-sm text-gray-500 col-span-12 sm:col-span-4 capitalize">
              Time Taken
            </p>
            <p className="text-sm col-span-12 sm:col-span-8">
              {convertTime(user?.time_taken)}
            </p>
          </div>
        )}
        <div className="grid grid-cols-12 gap-2">
          <p className="text-sm text-gray-500 col-span-12 sm:col-span-4 capitalize">
            Experience
          </p>
          <p className="text-sm col-span-12 sm:col-span-8">
            {user?.work_experience}
          </p>
        </div>

        <div className="mt-4">
          <Button
            onClick={handleMove}
            variant="cubic"
            className="text-slate-800 mt-4 border border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white w-full"
          >
            <p>Move to next round</p>
          </Button>
        </div>

        {!isAssessmentReport && (
          <div className="relative w-full mt-2 inline-block group">
            <div
              onClick={user?.final_video_url ? handleGetVideoUrl : undefined}
            >
              <Button
                variant="cubic"
                className="relative peer active:bg-[#F8F8F8] active:left-[0.18rem] active:top-[0.18rem] overflow-visible py-3.5 border-blue-600 text-sm font-medium font-helvetica-neue leading-tight bg-white border text-blue-600 w-full"
              >
                <span className="absolute inset-0 overflow-hidden">
                  <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                </span>
                {loader.videoUrl ? (
                  <div>Loading...</div>
                ) : user?.final_video_url ? (
                  <p>View recording</p>
                ) : (
                  <p>Processing video...</p>
                )}
              </Button>
              <button
                className="absolute inset-0 h-9 w-full peer-active:bg-white bg-blue-600 border border-blue-600 -z-10 rounded-lg shadow-lg top-[0.25rem] left-[0.25rem] group-hover:top-[0.313rem] group-hover:left-[0.313rem]"
                id="shadow-button"
              ></button>
            </div>
          </div>
        )}

        {/* Download Report Component - Hidden for Call Screening and Assessment */}
        {!isCallScreeningReport && !isAssessmentReport && (
          <div className="mt-2">
            <CandidateReport candidateId={candidateId} roundId={roundId} />
          </div>
        )}
        {isCallScreeningReport && (
          <div className="mt-2">
            <DownloadReportAi {...downloadData} />
          </div>
        )}
      </main>
    </div>
  );
};

export default Profile;
