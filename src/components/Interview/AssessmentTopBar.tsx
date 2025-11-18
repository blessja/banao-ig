import Image from "next/image";
import { FC, useState } from "react";
import banaologo from "@/assets/banao-logo.png";
import { useDispatch, useSelector } from "react-redux";
import { MainState } from "@/store/store";
import { cn } from "@/utils/cn";
import { updateRecorderSlice } from "@/store/slices/recorderSlice";
import Button from "../Button/Button";
import { CustomSpinner } from "@/svg";
import ReportIssue from "./ReportIssue";
import ReportSuccess from "./ReportSuccess";
import { EllipsisVerticalIcon } from "lucide-react";

interface AssessmentTopBarProps {
  className?: string;
  currenPath?: string;
  onNext: () => void;
  onSkip: () => void;
  showSkip?: boolean;
  currentTab: string;
  activeTab: string;
  loading: boolean;
  showNext: boolean
}

const AssessmentTopBar: FC<AssessmentTopBarProps> = ({
  className,
  currenPath,
  onNext,
  onSkip,
  showSkip,
  currentTab,
  activeTab,
  loading,
  showNext
}) => {
  const { allowQuestionAudio } = useSelector(
    (state: MainState) => state.recorderSlice
  );
  const dispatch = useDispatch();
  const [isWaiting, setIsWaiting] = useState(false);
  const [showTechnicalIssueForm, setShowTechnicalIssueForm] = useState(false);
  const [showSuccessForm, setShowSuccessForm] = useState(false);
  const [showMessageIcon, setShowMessageIcon] = useState(false);
  // Toggle the allowQuestionAudio flag in the store
  const toggleAllowQuestionAudio = () =>
    dispatch(updateRecorderSlice({ allowQuestionAudio: !allowQuestionAudio }));

  const handleSkip = () => {
    setIsWaiting(true);
    setTimeout(() => {
      onSkip();
      setIsWaiting(false);
    }, 1000);
  };

  const handleNextClick = () => {
    setIsWaiting(true);
    setTimeout(() => {
      onNext();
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

    const handleEllipsisClick = () => {
    setShowMessageIcon(!showMessageIcon);
  };

  return (
    <div
      className={cn(
        `hidden lg:flex w-[calc(100%-2rem)] px-14 py-6 ml-4 sticky top-4 rounded-lg justify-between items-center z-10 h-[4.5rem] mb-5`,
        className = "bg-white"
      )}
    >
      <div className="flex gap-3 items-center justify-center">
        <p className="bg-gradient-to-r from-purple-700 to-teal-400 inline-block text-transparent bg-clip-text text-xl font-normal font-helvetica-neue leading-snug">
          InterviewGod.ai
        </p>
      </div>
      {/* Display the "Next" button only if not on the "/assessment" path or "completed" tab */}
      {currenPath === "/assessment" ||
        currentTab === "completed" ||
        currentTab === "anticheat" ? null : (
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
          {
            showNext && activeTab != "ide" && <Button
              className="text-white w-[10rem] h-[2.8rem] bg-black flex items-center justify-center "
              onClick={handleNextClick}
              disabled={isWaiting || loading}
              variant="simple"
            >
              {isWaiting || loading ? (
                <div className="flex justify-center items-center h-[18px]">
                  <CustomSpinner />
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span>Next</span>
                  <span>&#8594;</span>
                </div>
              )}
            </Button>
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
        <ReportIssue phone="" onClose={handleCloseAll} onSuccess={handleReportSuccess} />
      )}

      {/* Technical Issue Success Popup */}
      {showSuccessForm && (
        <ReportSuccess onEditForm={handleEditForm} onClose={handleCloseAll} />
      )}
    </div>
  );
};

export default AssessmentTopBar;

{
  /*"use client";

import Image from "next/image";
import { FC } from "react";
import banaologo from "@/assets/banao-logo.png";
import { useDispatch, useSelector } from "react-redux";
import { MainState } from "@/store/store";
import { cn } from "@/utils/cn";
import { updateRecorderSlice } from "@/store/slices/recorderSlice";
import Button from "../Button/Button";


interface AssessmentTopBarProps {
    className?: string;
    currenPath?: string;
    onNext: () => void;
    onSubmit: () => void;  // Function to handle form submission
    currentTab: string;  // Current active tab
}

const AssessmentTopBar: FC<AssessmentTopBarProps> = ({
    className,
    currenPath,
    onNext,
    onSubmit,
    currentTab,
}) => {
    const { allowQuestionAudio } = useSelector(
        (state: MainState) => state.recorderSlice
    );
    const dispatch = useDispatch();

    // Toggle the allowQuestionAudio flag in the store
    const toggleAllowQuestionAudio = () =>
        dispatch(updateRecorderSlice({ allowQuestionAudio: !allowQuestionAudio }));

    const handleNextClick = () => {
        onSubmit();  // Call submission function before moving to the next tab
        onNext();    // Move to the next tab
    };

    return (
        <div
            className={cn(
                "w-[calc(100%-2rem)] px-14 py-6 ml-4 sticky top-4 rounded-lg flex justify-between items-center bg-neutral-50 text-white z-10",
                className
            )}
        >
            <div className="flex gap-3 items-center justify-center">
                <p className="bg-gradient-to-r from-purple-700 to-teal-400 inline-block text-transparent bg-clip-text text-xl font-normal font-helvetica-neue leading-snug">
                    interviewgod
                </p>
                <div className="w-px h-6 bg-gradient-to-r from-purple-700 to-teal-400" />
                <Image
                    className="w-[5.378rem] h-5"
                    src={banaologo}
                    alt="Banao Logo"
                    width={86}
                    height={20}
                />
            </div>
       
            {currenPath === "/assessment" || currentTab === "completed" ? null : (
                <div className="flex justify-center items-center gap-10 text-[#737780]">
                    <Button className="text-white bg-black" onClick={handleNextClick}>
                        Next
                        <span className='font-size:100px;'>&#8594;</span>
                    </Button>
                </div>
            )}
        </div>
    );
};

export default AssessmentTopBar;
}
*/
}
