import { TwoArrowsPointingOutCustom } from "@/svg";
import { cn } from "@/utils/cn";
import { FC, useEffect, useRef, useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { antiCheatAPI } from "@/services/interview";
import { useToast } from "../ui/use-toast";
import { usePathname } from "next/navigation";
import React from "react";
import { postCheatingType } from "@/services/interview";
import { AssessmentDetailsData, InterviewDetailsData } from "@/services/interface";

const useVisibilityState = () => {
  const [state, setState] = useState<string | null>(null);
  const [hasBeenHidden, setHasBeenHidden] = useState(false);

  useEffect(() => {
    if (typeof document !== "undefined") {
      setState(document.visibilityState);

      const handleVisibilityChange = () => {
        const newVisibilityState = document.visibilityState;
        setState(newVisibilityState);

        if (newVisibilityState === "hidden") {
          setHasBeenHidden(true);
          // console.log("hidden");
        }
      };

      document.addEventListener("visibilitychange", handleVisibilityChange);

      return () => {
        document.removeEventListener(
          "visibilitychange",
          handleVisibilityChange
        );
      };
    }
  }, []);

  return { state, hasBeenHidden };
};


const useMultipleMonitorDetection = () => {
  const [isSecondaryMonitor, setIsSecondaryMonitor] = useState<any>(false);

  useEffect(() => {
    const detectMonitor = () => {
      if ('screen' in window && 'isExtended' in window.screen) {
        setIsSecondaryMonitor((window.screen as any).isExtended);
      } else {
        const screenWidth = window.screen.width;
        const screenHeight = window.screen.height;
        const availWidth = window.screen.availWidth;
        const availHeight = window.screen.availHeight;
        
        const windowLeft = window.screenLeft || window.screenX || 0;
        const windowTop = window.screenTop || window.screenY || 0;
        
        const isOnSecondaryScreen = 
          windowLeft < 0 || 
          windowTop < 0 || 
          windowLeft >= availWidth || 
          windowTop >= availHeight ||
          (screenWidth > availWidth && Math.abs(windowLeft) > 100) ||
          (screenHeight > availHeight && Math.abs(windowTop) > 100);
        
        setIsSecondaryMonitor(isOnSecondaryScreen);
      }
    };

    detectMonitor();

    window.addEventListener("resize", detectMonitor);
    window.addEventListener("focus", detectMonitor);
    
    return () => {
      window.removeEventListener("resize", detectMonitor);
      window.removeEventListener("focus", detectMonitor);
    };
  }, []);

  return isSecondaryMonitor;
};

export { useVisibilityState };

interface VideoPlayerProps {
  videoDeviceId: ConstrainDOMString | null;
  token: string;
  toggleToast?: (value: boolean) => void;
  setToastMessage?: React.Dispatch<React.SetStateAction<string>>;
  activeTab?: string;
  isIde?: boolean;
  showGptPanel?: boolean;
  interviewDetails?: InterviewDetailsData | null;
  assessmentDetails ?: AssessmentDetailsData | null;
  allOver ?: boolean
}

const VideoPlayer: FC<VideoPlayerProps> = ({
  videoDeviceId,
  token,
  toggleToast,
  setToastMessage,
  activeTab,
  isIde,
  showGptPanel,
  interviewDetails,
  assessmentDetails,
  allOver
}) => {
  const { toast } = useToast();
  const videoPlayerRef = useRef<HTMLVideoElement>(null);
  const [videoCollapse, setVideoCollapse] = useState(false);
  const toggleVideoCollapse = () => setVideoCollapse((prev) => !prev);
  const currentPath = usePathname();

  const { state, hasBeenHidden } = useVisibilityState();
  const isSecondaryMonitor = useMultipleMonitorDetection();

  useEffect(() => {
    if (isSecondaryMonitor && (interviewDetails || assessmentDetails)) {
      const updateCheatingStatus = async () => {
        try {
          if (interviewDetails?.interview_settings.multiple_monitors_detection || assessmentDetails?.assessment_settings.multiple_monitors_detection) {
            const data = await postCheatingType(token, "MULTIPLE_MONITORS");
            localStorage.setItem("cheatingStatus", JSON.stringify(data));
          }
        } catch (error) {
          console.error(
            "Error posting MULTIPLE_MONITORS cheating type:",
            error
          );
        }
      };

      updateCheatingStatus();
    }
  }, [isSecondaryMonitor, interviewDetails, assessmentDetails]);

  useEffect(() => {
    if (activeTab && activeTab == "ide") {
      setVideoCollapse(true)
    }
    if (isIde) {
      setVideoCollapse(true)
    }
  }, [activeTab, isIde])

  useEffect(() => {
    if (hasBeenHidden && (interviewDetails || assessmentDetails)) {
      const updateCheatingStatus = async () => {
        try {
          // Only post cheating if tab proctoring is enabled AND (allOver is explicitly false OR activeTab is explicitly not "completed")
          const isTabProctoringEnabled = interviewDetails?.interview_settings.tab_proctoring || assessmentDetails?.assessment_settings.tab_proctoring;
          const isNotCompleted = allOver === false || (activeTab !== undefined && activeTab !== "completed");
          
          if (isTabProctoringEnabled && isNotCompleted) {
            const data = await postCheatingType(token, "TAB_PROCTORING");
            localStorage.setItem("cheatingStatus", JSON.stringify(data));
          }
        } catch (error) {
          console.error("Error posting TAB_PROCTORING cheating type:", error);
        }
      };

      updateCheatingStatus();
    }
  }, [hasBeenHidden, interviewDetails, assessmentDetails, allOver, activeTab]);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const setupStream = async () => {
      if (videoPlayerRef.current && videoDeviceId) {
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: { deviceId: videoDeviceId },
            audio: false,
          });
          if (videoPlayerRef.current) {
            videoPlayerRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error("Error setting up video stream:", error);
        }
      }
    };

    setupStream();

    return () => {
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [videoDeviceId]);

  const captureImage = (video: HTMLVideoElement) => {
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    context?.drawImage(video, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg");
  };

  useEffect(() => {
    const uploadImageForAntiCheat = async () => {
      if (videoPlayerRef.current) {
        try {
          const dataUrl = captureImage(videoPlayerRef.current);
          const base64Image = dataUrl.split(",")[1];
          const resp = await antiCheatAPI(token, base64Image);
          // if (resp?.message && resp?.message !== "NO_CHEATING") {
          //   toast({ variant: "destructive", description: resp.message });
          // }
          if (resp?.message && resp?.message !== "NO_CHEATING") {
            if (setToastMessage && toggleToast) {
              setToastMessage(resp?.message);
              toggleToast(true);
            }
          }
        } catch (error) {
          console.error("Error in anti-cheat monitoring:", error);
        }
      }
    };

    const intervalId = setInterval(uploadImageForAntiCheat, 10000);

    return () => {
      clearInterval(intervalId);
    };
  }, [token, toast]);

  return (
    <div
      data-testid="video-player-container"
      className={cn(
        "flex flex-col w-[17.916vw] max-w-64 rounded-lg gap-0 absolute transition-all duration-300 z-10",
        videoCollapse ? "bottom-0" : "bottom-6",
        showGptPanel ? "right-[450px]" : "right-6",
      )}
    >
      <div
        className={cn(
          "py-1 px-3 flex justify-start items-center rounded-t-lg transition-all duration-200",
          videoCollapse
            ? "bg-blue-100"
            : currentPath === "/start-assessment"
              ? "bg-[#F6F6F7]"
              : "bg-white"
        )}
      >
        <button
          onClick={toggleVideoCollapse}
          className="text-blue-600 hover:text-blue-700 transition-all duration-200"
        >
          {videoCollapse ? (
            <TwoArrowsPointingOutCustom className="w-4 h-4" />
          ) : (
            <ChevronDownIcon className="w-4 h-4" />
          )}
        </button>
      </div>
      <video
        data-testid="video-player"
        className={cn(
          "w-[17.916vw] max-w-64 h-[9.5rem] bg-gradient-to-b from-black to-black rounded-b-lg ",
          videoCollapse ? "hidden" : "block"
        )}
        autoPlay
        muted
        ref={videoPlayerRef}
      ></video>
    </div>
  );
};

export default VideoPlayer;