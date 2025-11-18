"use client";

import { FC, Suspense, useEffect } from "react";
import { useSelector } from "react-redux";
import { MainState } from "@/store/store";
import dynamic from "next/dynamic";
import { notFound, usePathname, useSearchParams } from "next/navigation";
import AssignmentPermissions from "@/components/Interview/AssignmentPermissions";

const Assessment = dynamic(() => import("./components/assessment"));

interface AssessmentProps {
  searchParams: {
    token: string | null;
    email: string | null;
    name: string | null;
  };
}

const AssessmentWrapper: FC<AssessmentProps> = ({ searchParams }) => {
  const { token, email, name } = searchParams;

  // Use search params from URL if present
  const searchParamsFromUrl = useSearchParams();
  const urlToken = searchParamsFromUrl.get("token");
  const urlEmail = searchParamsFromUrl.get("email");
  const urlName = searchParamsFromUrl.get("name");

  // Fallback logic
  const finalToken = urlToken || token;
  const finalEmail = urlEmail || email || "";
  const finalName = urlName || name || "";

  // Handle missing token (only token is required)
  if (!finalToken) {
    notFound();
  }

  // Device/permission logic
  const { allowRecording, videoDeviceId, audioDeviceId } = useSelector(
    (state: MainState) => state.recorderSlice
  );

  return (
    <>
      {videoDeviceId && audioDeviceId && allowRecording ? (
        <Assessment />
      ) : (
        <AssignmentPermissions name={finalName} token={finalToken} />
      )}
    </>
  );
};


const Home: FC<AssessmentProps> = (props) => {
  const currentPath = usePathname();

  useEffect(() => {
    document.title = "InterviewGod - Assessment";
    // Update OG title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", "InterviewGod - Assessment");
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:title");
      meta.content = "InterviewGod - Assessment";
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AssessmentWrapper {...props} />
    </Suspense>
  );
};

export default Home;
