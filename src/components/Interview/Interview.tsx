// src/components/Interview/Interview.tsx
"use client";

import { FC } from "react";
import InterviewPermissions from "./InterviewPermissions";
import { useSelector } from "react-redux";
import { MainState } from "@/store/store";
import dynamic from "next/dynamic";

const Video = dynamic(() => import("@/components/Video/Video"));

interface InterviewProps {
  name: string;
  email: string;
  token: string;
}

const Interview: FC<InterviewProps> = ({ name, token, email }) => {
  const { allowRecording, videoDeviceId, audioDeviceId } = useSelector(
    (state: MainState) => state.recorderSlice
  );
  return (
    <>
      {videoDeviceId && audioDeviceId && allowRecording ? (
        <Video token={token} />
      ) : (
        <InterviewPermissions name={name} token={token} />
      )}
    </>
  );
};

export default Interview;