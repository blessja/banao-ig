"use client";

import Image from "next/image";
import { FC, useState } from "react";
// import banaologo from "@/assets/banao-logo.png";
import banao_logo from "@/assets/interview/icons/banao_logo.svg"
import chat_icon from "@/assets/interview/icons/chat_icon.svg"
import message_icon from "@/assets/interview/icons/message_icon.svg";
import check_icon from "@/assets/interview/icons/check_icon.svg";
import {
  EllipsisVerticalIcon,
  SpeakerWaveIcon,
} from "@heroicons/react/24/solid";
import { useDispatch, useSelector } from "react-redux";
import { MainState } from "@/store/store";
import { cn } from "@/utils/cn";
import { updateRecorderSlice } from "@/store/slices/recorderSlice";
import { CustomSpinner } from "@/svg";
import { InterviewDetailsData } from "@/services/interface";
import ReportIssue from "./ReportIssue";
import ReportSuccess from "./ReportSuccess";

interface InterviewTopBarProps {
  className?: string;
  currentPath?: string;
  onSkip: () => void;
  showSkip?: boolean;
  toggleGpt?: () => void;
  toggleReport?: () => void;
  interviewDetails?: InterviewDetailsData | null
}

const InterviewTopBar: FC<InterviewTopBarProps> = ({
  className,
  currentPath,
  showSkip,
  onSkip,
  toggleGpt,
  toggleReport,
  interviewDetails
}) => {
  const { allowQuestionAudio } = useSelector(
    (state: MainState) => state.recorderSlice
  );
  const dispatch = useDispatch();
  const toggleAllowQuestionAudio = () =>
    dispatch(updateRecorderSlice({ allowQuestionAudio: !allowQuestionAudio }));
  const [isWaiting, setIsWaiting] = useState(false);
  const [showTechnicalIssueForm, setShowTechnicalIssueForm] = useState(false);
  const [showSuccessForm, setShowSuccessForm] = useState(false);
  const [showMessageIcon, setShowMessageIcon] = useState(false);

  const handleEllipsisClick = () => {
    setShowMessageIcon(!showMessageIcon);
  };
  const handleSkip = () => {
    setIsWaiting(true);
    setTimeout(() => {
      onSkip();
      setIsWaiting(false);
    }, 1000);
  };

  const handleReportClick = () => {
    setShowTechnicalIssueForm(true);
    setShowSuccessForm(false);
  };

  const handleReportSuccess = () => {
    setShowTechnicalIssueForm(false);
    setShowSuccessForm(true);
  };

  const handleEditForm = () => {
    setShowSuccessForm(false);
    setShowTechnicalIssueForm(true);
  };

  const handleCloseAll = () => {
    setShowTechnicalIssueForm(false);
    setShowSuccessForm(false);
  };
  
  return (
    <div
      className={cn(
        "hidden lg:flex w-[calc(100%-2rem)] px-14 py-6 ml-4 sticky top-4 rounded-lg justify-between items-center z-10 h-[4.5rem]",
        className = "bg-white"
      )}
    >
      <div className="flex gap-3 items-center justify-center">
        <p className="bg-gradient-to-r from-purple-700 to-teal-400 inline-block text-transparent bg-clip-text text-xl font-normal font-helvetica-neue leading-snug">
          InterviewGod.ai
        </p>
        {/* <div className="w-[1px] h-6 bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF]"></div>
        <div className="w-[86px] h-5">
          <Image src={banao_logo} alt="banao_logo" width={86} height={20}/>
        </div> */}
      </div>
      {currentPath !== "/assessment" && (
        <div className="flex justify-center items-center gap-10 text-[#737780]">
          {showSkip && (
            <button
              className="text-black w-[8rem] h-[2.8rem] bg-white flex items-center justify-center rounded-lg border border-[#152137] "
              onClick={handleSkip}
              disabled={isWaiting}
            >
              {isWaiting ? (
                <div className="flex justify-center items-center h-[18px]">
                  <CustomSpinner />
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span>Skip</span>
                </div>
              )}
            </button>
          )}
          <button
            onClick={toggleAllowQuestionAudio}
            className={cn(
              "hover:text-zinc-500",
              allowQuestionAudio && "text-blue-500 hover:text-blue-600"
            )}
            data-testid="speaker-button"
          >
            <SpeakerWaveIcon className="size-6" />
          </button>

          {interviewDetails?.interview_settings.chatgpt_intregration &&
            <div className="cursor-pointer" onClick={toggleGpt}>
              <Image src={chat_icon} alt="chat icon" height={26} width={26} />
            </div>
          }

          <button onClick={handleEllipsisClick} className="hover:text-zinc-500 relative group">
            <EllipsisVerticalIcon className="size-6" />
            {/* Hover popup */}
            {showMessageIcon && (
              <div onClick={handleReportClick} className="absolute top-full left-[-64px] mt-6 pl-2 transform -translate-x-1/2 w-[164px] h-[40px] bg-white text-black text-[14px] rounded-lg border border-[#CCCCCC] opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-20 flex items-center justify-left shadow-[1px_2px_0px_0px_rgba(0,0,0,0.08)] cursor-pointer">
                Report Issue
              </div>
            )}
          </button>
        </div>
      )}

      {/* Technical Issue Form Popup */}
      {showTechnicalIssueForm && (
        <ReportIssue phone=""  onClose={handleCloseAll} onSuccess={handleReportSuccess} />
      )}

      {/* Technical Issue Success Popup */}
      {showSuccessForm && (
        <ReportSuccess onEditForm={handleEditForm} onClose={handleCloseAll} />
      )}
    </div>
  );
};


export default InterviewTopBar;
