import React from "react";
import Card from "./Card";
import security from "@/assets/report/security.svg";
import VideoPlayer from "./VideoPalyer";
import { useEffect, useRef, useState } from "react";
import { useOnScreen } from "@/hooks/useOnScreen";
import {
  getCheatingStatus,
  getInterviewDetails,
  getPresignedUrl,
} from "@/services/report";
import { CardContent } from "@/components/ui/card";

export interface CheatingStaus {
  AI_PLAGIARISM: boolean;
  AUDIO_MISSMATCH: boolean;
  COPY_PASTE: boolean;
  EXIT_FULLSCREEN: boolean;
  EYE_GAZING: boolean;
  LOOKING_AWAY: boolean;
  MULTIPLE_MONITORS: boolean;
  MULTIPLE_PEOPLE: boolean;
  TAB_PROCTORING: boolean;
  LOOKING_AWAY_STARTED: boolean;
  LOOKING_AWAY_FINISHED: boolean;
  NO_FACE: boolean;
  FACE_VERIFICATION: boolean;
  FACE_VERIFICATION_FINISHED: boolean;
  FACE_VERIFICATION_STARTED: boolean;
  SPEAKER_VERIFICATION: boolean;
  SPEAKER_VERIFICATION_ENDED: boolean;
  SPEAKER_VERIFICATION_STARTED: boolean;
}

export interface InterviewSettings {
  photos_per_minute: number;
  no_of_warnings: number;
  full_screen_mode: boolean;
  multiple_monitors_detection: boolean;
  ai_plagiarism_detection: boolean;
  copy_paste_tracking: boolean;
  tab_proctoring: boolean;
  multiple_people_detection: boolean;
  full_screen_action: string;
  chatgpt_intregration: boolean;
  lip_sync: boolean;
  LOOKING_AWAY: boolean;
  DESKTOP_ENV: boolean;
  kyc_verification: boolean;
}

export const baseCheatingChecks: {
  id: string;
  name: string;
  description: string;
}[] = [
  {
    id: "NO_FACE",
    name: "No face detected",
    description: "Detects if no face was visible during the test.",
  },
  {
    id: "AI_PLAGIARISM",
    name: "AI plagiarism",
    description:
      "Detects whether a candidate has received help from an outside source. This feature uses artificial intelligence.",
  },
  {
    id: "COPY_PASTE",
    name: "Copy / Paste tracking",
    description:
      "Tracks whether the candidate has pasted something in the test.",
  },
  {
    id: "EXIT_FULLSCREEN",
    name: "Exit fullscreen",
    description:
      "Tracks whether the candidate left fullscreen mode during the test.",
  },
  {
    id: "LOOKING_AWAY",
    name: "Looking away",
    description:
      "Tracks if the candidate frequently looked away from the screen.",
  },
  {
    id: "MULTIPLE_MONITORS",
    name: "Multiple monitors",
    description: "Detects the use of multiple monitors during the test.",
  },
  {
    id: "MULTIPLE_PEOPLE",
    name: "Multiple people",
    description: "Detects if more than one person is visible during the test.",
  },
  {
    id: "TAB_PROCTORING",
    name: "Tab proctoring",
    description:
      "Tracks whether the candidate moved out of the tab during the test.",
  },
  {
    id: "FACE_VERIFICATION",
    name: "Face mismatch",
    description:
      "Verifies if the candidate's face matches the registered identity.",
  },
  {
    id: "AUDIO_MISMATCH",
    name: "Audio mismatch",
    description:
      "Detects if the candidate's voice does not match the registered identity.",
  },
];

const Component4 = ({
  candidateId,
  roundId,
  final_video_url,
}: {
  candidateId: number;
  roundId: number;
  final_video_url: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref, true, "100px");
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [cheatingStatus, setCheatingStatus] = useState<CheatingStaus | null>(
    null
  );
  const [interviewSettings, setInterviewSettings] =
    useState<InterviewSettings | null>(null);
  const [loading, setLoading] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);

  // Dynamic cheating checks based on settings
  const cheatingChecks = React.useMemo(() => {
    if (!interviewSettings)
      return baseCheatingChecks.filter(
        (check) =>
          check.id !== "FACE_VERIFICATION" && check.id !== "AUDIO_MISMATCH"
      );

    return baseCheatingChecks.filter((check) => {
      // Only show LOOKING_AWAY if it's enabled (true) in settings
      if (check.id === "LOOKING_AWAY") {
        return interviewSettings.LOOKING_AWAY === true;
      }

      // Only show FACE_VERIFICATION if kyc_verification is enabled (true) in settings
      if (check.id === "FACE_VERIFICATION") {
        return interviewSettings.kyc_verification === true;
      }

      // Only show AUDIO_MISMATCH if lip_sync is enabled (true) in settings
      if (check.id === "AUDIO_MISMATCH") {
        return interviewSettings.lip_sync === true;
      }

      // Show all other checks by default
      return true;
    });
  }, [interviewSettings]);

  // Debug logging
  useEffect(() => {
    console.log(
      `Component4 - isVisible: ${isVisible}, loading: ${loading}, hasFetched: ${hasFetched}`
    );
  }, [isVisible, loading, hasFetched]);

  useEffect(() => {
    (async () => {
      try {
        const response = await getInterviewDetails(roundId);
        console.log("settings", response);

        if (response?.data?.interview_settings) {
          const settings =
            typeof response.data.interview_settings === "string"
              ? JSON.parse(response.data.interview_settings)
              : response.data.interview_settings;

          setInterviewSettings(settings);
        }
      } catch (error) {
        console.error("Error fetching interview details:", error);
      }
    })();
  }, [roundId]);

  useEffect(() => {
    if (isVisible && !loading && !hasFetched) {
      console.log("Component4 - Starting to fetch data...");
      (async () => {
        setLoading(true);
        try {
          // Always fetch cheating status regardless of video URL
          const proctring = await getCheatingStatus(candidateId, roundId);
          if (proctring) setCheatingStatus(proctring?.cheating_status);

          console.log("cheatingReview:", proctring);

          // Only fetch video if final_video_url exists
          if (final_video_url) {
            console.log("Fetching video URL...");
            const response = await getPresignedUrl(final_video_url);
            console.log(response);

            if (response.presigned_url.url) {
              setVideoUrl(response.presigned_url.url);
            }
          }
          setHasFetched(true);
          console.log("Component4 - Data fetch completed");
        } catch (error) {
          console.error("Error in fetching data", error);
        } finally {
          setLoading(false);
        }
      })();
    }
  }, [isVisible, candidateId, roundId, final_video_url]);

  const getStatusDisplay = (
    item: any,
    cheatingStatus: CheatingStaus | null
  ) => {
    if (!cheatingStatus) {
      return {
        text: "No Data",
        className: "bg-stone-200 text-stone-700",
      };
    }

    // Special handling for LOOKING_AWAY
    if (item.id === "LOOKING_AWAY") {
      const lookingAwayStarted = cheatingStatus.LOOKING_AWAY_STARTED;
      const lookingAwayFinished = cheatingStatus.LOOKING_AWAY_FINISHED;
      const lookingAway = cheatingStatus.LOOKING_AWAY;

      // If not started and not finished, or started but not finished, show processing
      if (
        (lookingAwayStarted === false && lookingAwayFinished === false) ||
        (lookingAwayStarted === true && lookingAwayFinished === false)
      ) {
        return {
          text: "Processing",
          className: "bg-yellow-100 text-yellow-700",
        };
      }

      // If not started but finished, check the main LOOKING_AWAY status
      if (lookingAwayStarted === false && lookingAwayFinished === true) {
        if (lookingAway === true) {
          return {
            text: "Detected",
            className: "bg-red-100 text-red-700",
          };
        } else if (lookingAway === false) {
          return {
            text: "Not Detected",
            className: "bg-green-100 text-green-700",
          };
        }
      }

      // Use the regular LOOKING_AWAY status for other cases
      const status = cheatingStatus[item.id as keyof CheatingStaus];
      if (status === true) {
        return {
          text: "Detected",
          className: "bg-red-100 text-red-700",
        };
      } else if (status === false) {
        return {
          text: "Not Detected",
          className: "bg-green-100 text-green-700",
        };
      }
    }
    // Special handling for FACE_VERIFICATION
    else if (item.id === "FACE_VERIFICATION") {
      const faceVerificationStarted = cheatingStatus.FACE_VERIFICATION_STARTED;
      const faceVerificationFinished =
        cheatingStatus.FACE_VERIFICATION_FINISHED;
      const faceVerification = cheatingStatus.FACE_VERIFICATION;

      // If not started and not finished, or started but not finished, show processing
      if (
        (faceVerificationStarted === false &&
          faceVerificationFinished === false) ||
        (faceVerificationStarted === true && faceVerificationFinished === false)
      ) {
        return {
          text: "Processing",
          className: "bg-yellow-100 text-yellow-700",
        };
      }

      // If not started but finished, check the main FACE_VERIFICATION status
      // Note: For face verification, true means no mismatch, false means mismatch detected
      if (
        faceVerificationStarted === false &&
        faceVerificationFinished === true
      ) {
        if (faceVerification === true) {
          return {
            text: "Not Detected",
            className: "bg-green-100 text-green-700",
          };
        } else if (faceVerification === false) {
          return {
            text: "Detected",
            className: "bg-red-100 text-red-700",
          };
        }
      }

      // Use the regular FACE_VERIFICATION status for other cases
      // Note: For face verification, true means no mismatch, false means mismatch detected
      const status = cheatingStatus[item.id as keyof CheatingStaus];
      if (status === true) {
        return {
          text: "Not Detected",
          className: "bg-green-100 text-green-700",
        };
      } else if (status === false) {
        return {
          text: "Detected",
          className: "bg-red-100 text-red-700",
        };
      }
    }
    // Special handling for AUDIO_MISMATCH
    else if (item.id === "AUDIO_MISMATCH") {
      const speakerVerificationStarted =
        cheatingStatus.SPEAKER_VERIFICATION_STARTED;
      const speakerVerificationEnded =
        cheatingStatus.SPEAKER_VERIFICATION_ENDED;
      const speakerVerification = cheatingStatus.SPEAKER_VERIFICATION;

      // If not started and not ended, or started but not ended, show processing
      if (
        (speakerVerificationStarted === false &&
          speakerVerificationEnded === false) ||
        (speakerVerificationStarted === true &&
          speakerVerificationEnded === false)
      ) {
        return {
          text: "Processing",
          className: "bg-yellow-100 text-yellow-700",
        };
      }

      // If not started but ended, check the main SPEAKER_VERIFICATION status
      if (
        speakerVerificationStarted === false &&
        speakerVerificationEnded === true
      ) {
        if (speakerVerification === true) {
          return {
            text: "Detected",
            className: "bg-red-100 text-red-700",
          };
        } else if (speakerVerification === false) {
          return {
            text: "Not Detected",
            className: "bg-green-100 text-green-700",
          };
        }
      }

      // Use the regular SPEAKER_VERIFICATION status for other cases
      const status = cheatingStatus.SPEAKER_VERIFICATION;
      if (status === true) {
        return {
          text: "Detected",
          className: "bg-red-100 text-red-700",
        };
      } else if (status === false) {
        return {
          text: "Not Detected",
          className: "bg-green-100 text-green-700",
        };
      }
    } else {
      // Regular handling for other items
      const status = cheatingStatus[item.id as keyof CheatingStaus];
      if (status === true) {
        return {
          text: "Detected",
          className: "bg-red-100 text-red-700",
        };
      } else if (status === false) {
        return {
          text: "Not Detected",
          className: "bg-green-100 text-green-700",
        };
      }
    }

    // Default case
    return {
      text: "No Data",
      className: "bg-stone-200 text-stone-700",
    };
  };

  return (
    <div ref={ref}>
      <Card
        heading="Proctoring Analysis"
        icon={security}
        info={"TODO"}
        loading={loading || (isVisible && !hasFetched)}
        shimmerProps={{ video: true, lines: true }}
      >
        <div className="flex flex-col w-full">
          <CardContent className="p-0">
            <h2 className="text-[14px] font-bold mb-2">
              Cheating Detection Results
            </h2>
            {cheatingChecks.map((item) => {
              const statusDisplay = getStatusDisplay(item, cheatingStatus);

              return (
                <div
                  key={item.id}
                  className="flex justify-between items-start pb-4"
                >
                  <div className="w-8/12 md:w-10/12">
                    <p className="text-[14px] text-[#152137]">{item.name}</p>
                    <p className="text-[10px] text-[#818793] mt-1">
                      {item.description}
                    </p>
                  </div>
                  <div
                    className={`px-3 text-center py-1 text-[12px] font-semibold rounded-full ${statusDisplay.className}`}
                  >
                    {statusDisplay.text}
                  </div>
                </div>
              );
            })}
          </CardContent>
          <VideoPlayer candidateId={candidateId} roundId={roundId} />
        </div>
      </Card>
    </div>
  );
};

export default Component4;
