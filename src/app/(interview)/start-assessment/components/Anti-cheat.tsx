"use client";

import Interview from "@/components/Interview/Interview";
// import { Metadata } from "next";
import { notFound, useSearchParams } from "next/navigation";
import { FC } from "react";
import InterviewPermissions from "@/components/Interview/InterviewPermission2";
import { useSelector } from "react-redux";
import { MainState } from "@/store/store";
import dynamic from "next/dynamic";

const Video = dynamic(() => import("@/components/Video/Video"));

// export const metadata: Metadata = {
// 	title: "Interview - Interview God",
// 	description: "AI Interview for your success",
// };

interface InterviewProps {
  name: string;
  token: string;
  startTest: () => void;
  // email:string
}
const Home: FC<InterviewProps> = ({ token, name, startTest }) => {
  const searchParamsFromUrl = useSearchParams();

  const {
    allowRecording,
    videoDeviceId,
    audioDeviceId: any,
  } = useSelector((state: MainState) => state.recorderSlice);
  const start = () => {
    if (videoDeviceId) startTest();
  };

  return (
    <div>
      {/* <Video token={token} /> */}

      <InterviewPermissions start={start} />
    </div>
  );
};

export default Home;
