// src/components/Interview/InterviewPermissions.tsx
"use client";
import banaologo from "@/assets/banao-logo.png";
import { updateRecorderSlice } from "@/store/slices/recorderSlice";
import { MainState } from "@/store/store";
import { CustomSpinner } from "@/svg";
import { SpeakerWaveIcon } from "@heroicons/react/24/solid";
import { MicrophoneIcon, VideoCameraIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import { FC, useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import DeviceOptionsDropdown from "./DeviceOptionsDropdown";
import { cn } from "@/utils/cn";
import Button from "../Button/Button";
import {
  getInterviewDetails,
  startInterviewAPI,
  testMic,
  cameraTest,
  getLipSyncUploadUrl,
  uploadLipSync,
  testLipSync,
  postCheatingType,
} from "@/services/interview";
import { useToast } from "../ui/use-toast";
import {
  addQuestion,
  addTotalQuestions,
  setInterviewDetails,
  updateFullScreen,
  updatePresignedUrl,
  updateScreenSize,
} from "@/store/slices/otherSlice";
import background from "@/assets/background.svg";
import restricted from "@/assets/accessrestricted.svg";
import InterviewTopBar from "./InterviewTopBar";
import { usePathname } from "next/navigation";
import ConicSpinner from "../ui/ConicSpinner";
import { useAudioAnalyzer } from "@/utils/audioanalyzer";
import { AnimatePresence } from "framer-motion";
import InterviewToast from "../Toast/InterviewToast";
import { Info, Loader2 } from "lucide-react";
import warnningImage from "@/assets/interview/icons/warnning.svg";
import checkImage from "@/assets/interview/icons/check.svg";
import likeImage from "@/assets/interview/icons/like.svg";
import { motion } from "framer-motion";
interface InterviewPermissionsProps {
  name: string;
  token: string;
}
type devicesState = {
  audioDevices: MediaDeviceInfo[];
  videoDevices: MediaDeviceInfo[];
  speakerDevices: MediaDeviceInfo[];
  audioCheck: boolean;
  videoCheck: boolean;
  startLoading: boolean;
  initialLoading: boolean;
  testingMic: boolean;
};
const initialDevices: devicesState = {
  audioDevices: [],
  videoDevices: [],
  speakerDevices: [],
  audioCheck: false,
  videoCheck: false,
  startLoading: false,
  initialLoading: false,
  testingMic: false,
};
const cameraChecklist = [
  "Checking your appearance and attire.",
  "Checking if your face is clearly visible and centered.",
  "Testing your internet stability.",
  "Analyzing your background",
];
const InterviewPermissions: FC<InterviewPermissionsProps> = ({
  name,
  token,
}) => {
  const [devices, setDevices] = useState<devicesState>(initialDevices);
  const [testAudioStream, setTestAudioStream] = useState<MediaStream | null>(
    null
  );
  const { startLoading, initialLoading, testingMic } = devices;
  const isSpeaking = useAudioAnalyzer(testAudioStream, startLoading);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunkIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const recordingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [isMicTestDone, setisMicTestDone] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [micTestPhase, setMicTestPhase] = useState<
    "idle" | "recording" | "processing" | "success"
  >("idle");
  const [processingCountdown, setProcessingCountdown] = useState(10);
  const [recordingCountdown, setRecordingCountdown] = useState(10);
  const [voiceDetected, setVoiceDetected] = useState(false);
  const [similarityScore, setSimilarityScore] = useState<number | null>(null);
  const [fullscreenAttempted, setFullscreenAttempted] = useState(false);
  const [micTestError, setMicTestError] = useState(false);
  const [cameraTestPhase, setCameraTestPhase] = useState<
    "idle" | "testing" | "success" | "error"
  >("idle");
  const [isCameraTestStarted, setIsCameraTestStarted] = useState(false);
  const [cameraChecklistStatus, setCameraChecklistStatus] = useState([
    false,
    false,
    false,
    false,
  ]);
  const [isCameraTestSuccess, setIsCameraTestSuccess] = useState(false);
  const [isCameraTestDone, setIsCameraTestDone] = useState(false);
  const [cameraTestError, setCameraTestError] = useState("");
  // Remove showCameraSuccessScreen state as it's causing the issue
  const [animatingChecks, setAnimatingChecks] = useState(false);

  // New state variables for lip sync test
  const [isLipSyncTestStarted, setIsLipSyncTestStarted] = useState(false);
  const [isLipSyncTestDone, setIsLipSyncTestDone] = useState(false);
  const [lipSyncTestPhase, setLipSyncTestPhase] = useState<
    "idle" | "recording" | "processing" | "success"
  >("idle");
  const [lipSyncRecordingCountdown, setLipSyncRecordingCountdown] = useState(5);
  const [lipSyncProcessingCountdown, setLipSyncProcessingCountdown] =
    useState(10);
  const [lipSyncTestError, setLipSyncTestError] = useState(false);
  const lipSyncTestPhrase = "Pack my box with five dozen quality jugs.";
  const [lipSyncUrl, setLipSyncUrl] = useState("");

  // Multi-monitor detection state variables
  const [screenCount, setScreenCount] = useState(1);
  const [isMultiMonitor, setIsMultiMonitor] = useState(false);
  const [screenPermissionDenied, setScreenPermissionDenied] = useState(false);
  const [screenApiAvailable, setScreenApiAvailable] = useState(false);
  const [screenPermissionChecked, setScreenPermissionChecked] = useState(false);
  const [permissionsGranted, setPermissionsGranted] = useState(false);

  const testPhrase =
    "Hello! I'm using InterviewGod.ai. My mic is working and I'm ready to begin.";
  const interviewDetails = useSelector(
    (state: MainState) => state.otherSlice.interviewDetails
  );
  const dispatch = useDispatch();
  const { toast } = useToast();
  const {
    audioDeviceId,
    videoDeviceId,
    speakerDeviceId,
    audioDeviceName,
    videoDeviceName,
    speakerDeviceName,
  } = useSelector((state: MainState) => state.recorderSlice);
  // Fix: Moved useRef to the top level of the component, following the Rules of Hooks.
  const testIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const isFullscreenSupported = () => {
    return !!(
      document.documentElement.requestFullscreen ||
      (document.documentElement as any).webkitRequestFullscreen ||
      (document.documentElement as any).mozRequestFullScreen ||
      (document.documentElement as any).msRequestFullscreen
    );
  };
  const getFullscreenElement = () => {
    return (
      document.fullscreenElement ||
      (document as any).webkitFullscreenElement ||
      (document as any).mozFullScreenElement ||
      (document as any).msFullscreenElement
    );
  };
  const requestFullscreenSync = (element: HTMLElement) => {
    if (element.requestFullscreen) {
      return element.requestFullscreen();
    } else if ((element as any).webkitRequestFullscreen) {
      return (element as any).webkitRequestFullscreen();
    } else if ((element as any).mozRequestFullScreen) {
      return (element as any).mozRequestFullScreen();
    } else if ((element as any).msRequestFullscreen) {
      return (element as any).msRequestFullscreen();
    } else {
      return Promise.reject(new Error("Fullscreen API not supported"));
    }
  };
  const setAllDevices = async (stream: MediaStream) => {
    navigator.mediaDevices
      .enumerateDevices()
      .then((deviceInfos) => {
        const audioDevices = deviceInfos.filter(
          (obj) => obj.kind === "audioinput"
        );
        const videoDevices = deviceInfos.filter(
          (obj) => obj.kind === "videoinput"
        );
        const speakerDevices = deviceInfos.filter(
          (obj) => obj.kind === "audioinput"
        );
        setDevices((prev) => ({
          ...prev,
          audioDevices,
          videoDevices,
          speakerDevices,
        }));
        dispatch(
          updateRecorderSlice({
            audioDeviceId: audioDevices[0].deviceId,
            audioDeviceName: audioDevices[0].label,
            videoDeviceId: videoDevices[0].deviceId,
            videoDeviceName: videoDevices[0].label,
            speakerDeviceId: speakerDevices[0].deviceId,
            speakerDeviceName: speakerDevices[0].label,
          })
        );
        setDevices((prev) => ({
          ...prev,
          initialLoading: false,
        }));
        stream.getTracks().forEach((track) => track.stop());
      })
      .catch((err) => {
        console.log({ err });
        setDevices((prev) => ({ ...prev, initialLoading: false }));
      });
  };

  const handleRequestPermissions = async () => {
    setDevices((prev) => ({ ...prev, initialLoading: true }));

    // Reset screen permission states for retry
    setScreenPermissionDenied(false);
    setScreenPermissionChecked(false);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      await setAllDevices(stream);
      setPermissionsGranted(true);
      // After camera and mic permissions are granted, detect multiple monitors
      if (interviewDetails?.interview_settings.multiple_monitors_detection) {
        console.log("Permissions granted, now detecting multiple monitors...");
        // Add a small delay to ensure UI is ready
        setTimeout(() => {
          detectMultipleMonitors();
        }, 500);
      } else {
        // If screen detection is not required, mark as checked to allow progression
        setScreenPermissionChecked(true);
      }
    } catch (err) {
      console.log({ err });
      alert("Please allow video & audio recording to run the app");
      setDevices((prev) => ({ ...prev, initialLoading: false }));
    }
  };
  useEffect(() => {
    if (window) {
      if (audioDeviceId) {
        navigator.mediaDevices
          .getUserMedia({ audio: { deviceId: audioDeviceId } })
          .then((stream) => {
            setTestAudioStream(stream);
            const currentAudioTrack = stream.getAudioTracks()[0];
            const currentDeviceId = currentAudioTrack.getSettings().deviceId;
            const stopCurrentAudio = (e: CustomEvent) => {
              const str = e.detail as ConstrainDOMString;
              if (str === currentDeviceId) {
                stream.getTracks().forEach((track) => track.stop());
              }
            };
            window.addEventListener(
              "stop-test-audio",
              stopCurrentAudio as EventListener
            );
            return () => {
              window.removeEventListener(
                "stop-test-audio",
                stopCurrentAudio as EventListener
              );
            };
          })
          .catch((err) => {
            console.log({ err });
            dispatch(updateRecorderSlice({ audioDeviceId: null }));
            alert("Some errors occurred during accepting that audio device");
          });
      }
      if (videoDeviceId) {
        navigator.mediaDevices
          .getUserMedia({
            video: { deviceId: videoDeviceId, aspectRatio: 1.76 },
          })
          .then((stream) => {
            if (videoRef.current) {
              videoRef.current.srcObject = stream;
              const currentVideoTrack = stream.getVideoTracks()[0];
              const currentDeviceId = currentVideoTrack.getSettings().deviceId;
              const stopCurrentVideo = (e: CustomEvent) => {
                const str = e.detail as ConstrainDOMString;
                if (str === currentDeviceId) {
                  stream.getTracks().forEach((track) => track.stop());
                }
              };
              window.addEventListener(
                "stop-test-video",
                stopCurrentVideo as EventListener
              );
              return () => {
                window.removeEventListener(
                  "stop-test-video",
                  stopCurrentVideo as EventListener
                );
              };
            }
          })
          .catch((err) => {
            console.log({ err });
            dispatch(updateRecorderSlice({ videoDeviceId: null }));
            alert("Some errors occurred during accepting that video device");
          });
      }
    }
  }, [audioDeviceId, videoDeviceId, dispatch]);
  const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          const base64String = reader.result.split(",")[1];
          if (base64String) {
            resolve(base64String);
          } else {
            reject(
              new Error("Base64 string is empty after splitting Data URL.")
            );
          }
        } else {
          reject(new Error("FileReader result is not a string."));
        }
      };
      reader.onerror = (error) => {
        reject(error);
      };
      reader.readAsDataURL(blob);
    });
  };
  useEffect(() => {
    if (micTestPhase === "recording" && isSpeaking && !voiceDetected) {
      setVoiceDetected(true);
    }
  }, [isSpeaking, micTestPhase, voiceDetected]);
  useEffect(() => {
    if (micTestPhase === "recording" && recordingCountdown > 0) {
      const timer = setTimeout(() => {
        setRecordingCountdown((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (micTestPhase === "recording" && recordingCountdown === 0) {
      stopRecordingAndProcess();
    }
  }, [micTestPhase, recordingCountdown]);
  useEffect(() => {
    if (micTestPhase === "processing" && processingCountdown > 0) {
      const timer = setTimeout(() => {
        setProcessingCountdown((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [micTestPhase, processingCountdown]);
  const stopRecordingAndProcess = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
    }
    if (recordingTimeoutRef.current) {
      clearTimeout(recordingTimeoutRef.current);
      recordingTimeoutRef.current = null;
    }
    setMicTestPhase("processing");
    setProcessingCountdown(10);
    setDevices((prev) => ({ ...prev, testingMic: false }));
  };
  const processAudioTest = async () => {
    if (audioChunksRef.current.length > 0) {
      const audioBlob = new Blob(audioChunksRef.current, {
        type: "audio/webm",
      });
      try {
        const base64Audio = await blobToBase64(audioBlob);
        const response = await testMic(base64Audio, testPhrase);
        // const response = {similarity_score : 1}
        setSimilarityScore(response.similarity_score);
        if (response.similarity_score > 0.7) {
          setMicTestPhase("success");
          setTimeout(() => {
            setisMicTestDone(true);
          }, 2000);
        } else {
          resetMicTest();
          setShowToast(true);
          setMicTestError(true);
        }
      } catch (error) {
        console.error("Error processing audio:", error);
        resetMicTest();
        setShowToast(true);
        setToastMessage("Mic Test Failed, Please Try Again!");
      }
    } else {
      resetMicTest();
      setShowToast(true);
      setToastMessage("No audio detected. Please try again!");
    }
    audioChunksRef.current = [];
  };
  const resetMicTest = () => {
    setMicTestPhase("idle");
    setVoiceDetected(false);
    setRecordingCountdown(10);
    setProcessingCountdown(10);
    setDevices((prev) => ({ ...prev, testingMic: false }));
  };
  useEffect(() => {
    if (micTestPhase === "recording" && testAudioStream) {
      audioChunksRef.current = [];
      try {
        mediaRecorderRef.current = new MediaRecorder(testAudioStream, {
          mimeType: "audio/webm",
        });
        mediaRecorderRef.current.ondataavailable = (event) => {
          if (event.data.size > 0) {
            audioChunksRef.current.push(event.data);
          }
        };
        mediaRecorderRef.current.onstop = () => {
          processAudioTest();
        };
        mediaRecorderRef.current.start(1000);
        setDevices((prev) => ({ ...prev, testingMic: true }));
        recordingTimeoutRef.current = setTimeout(() => {
          if (
            mediaRecorderRef.current &&
            mediaRecorderRef.current.state !== "inactive"
          ) {
            stopRecordingAndProcess();
          }
        }, 10000);
      } catch (error) {
        console.error("Error setting up MediaRecorder:", error);
        toast({
          variant: "destructive",
          description:
            "Could not start microphone test. Please try another device.",
        });
        resetMicTest();
      }
    }
    return () => {
      if (recordingTimeoutRef.current) {
        clearTimeout(recordingTimeoutRef.current);
        recordingTimeoutRef.current = null;
      }
      if (
        mediaRecorderRef.current &&
        mediaRecorderRef.current.state !== "inactive"
      ) {
        try {
          mediaRecorderRef.current.stop();
        } catch (error) {
          console.error("Error stopping MediaRecorder:", error);
        }
      }
    };
  }, [micTestPhase, testAudioStream, toast]);
  const stopVideo = (id: ConstrainDOMString) => {
    const stopEvent = new CustomEvent("stop-test-video", {
      bubbles: true,
      detail: id,
    });
    window.dispatchEvent(stopEvent);
  };
  const stopAudio = (id: ConstrainDOMString) => {
    const stopEvent = new CustomEvent("stop-test-audio", {
      bubbles: true,
      detail: id,
    });
    window.dispatchEvent(stopEvent);
  };
  const selectAudioDevice = (device: MediaDeviceInfo) => {
    if (audioDeviceId !== null) {
      stopAudio(audioDeviceId);
    }
    if (device.deviceId === audioDeviceId) {
      return;
    } else {
      dispatch(
        updateRecorderSlice({
          audioDeviceId: device.deviceId,
          audioDeviceName: device.label,
        })
      );
    }
  };
  const selectSpeakerDevice = (device: MediaDeviceInfo) => {
    dispatch(
      updateRecorderSlice({
        speakerDeviceId: device.deviceId,
        speakerDeviceName: device.label,
      })
    );
  };
  const selectVideoDevice = (device: MediaDeviceInfo) => {
    if (videoDeviceId !== null) {
      stopVideo(videoDeviceId);
    }
    if (device.deviceId === videoDeviceId) {
      return;
    } else {
      dispatch(
        updateRecorderSlice({
          videoDeviceId: device.deviceId,
          videoDeviceName: device.label,
        })
      );
    }
  };
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isFullscreen = !!getFullscreenElement();
      dispatch(
        updateFullScreen({
          isFullScreen: isFullscreen,
          count: isFullscreen ? 0 : 1,
        })
      );
      console.log("Fullscreen state changed:", isFullscreen);
      if (!isFullscreen) {
        setFullscreenAttempted(false);
      }
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    document.addEventListener("mozfullscreenchange", handleFullscreenChange);
    document.addEventListener("MSFullscreenChange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener(
        "webkitfullscreenchange",
        handleFullscreenChange
      );
      document.removeEventListener(
        "mozfullscreenchange",
        handleFullscreenChange
      );
      document.removeEventListener(
        "MSFullscreenChange",
        handleFullscreenChange
      );
    };
  }, [dispatch]);
  const startBtnClickFunc = async (event: React.MouseEvent) => {
    try {
      setDevices((prev) => ({ ...prev, initialLoading: true }));
      setDevices((prev) => ({ ...prev, startLoading: true }));
      let fullscreenSuccess = false;
      if (
        !fullscreenAttempted &&
        isFullscreenSupported() &&
        interviewDetails?.interview_settings.full_screen_mode
      ) {
        setFullscreenAttempted(true);
        try {
          // Check if we're in desktop environment
          if (interviewDetails?.interview_settings.DESKTOP_ENV) {
            console.log(
              "Desktop environment detected, sending fullscreen event to Electron..."
            );
            window.electronAPI?.sendToElectron("go-full-screen", {
              message: "Request fullscreen from interview permissions",
            });
            // Assume success for desktop environment
            dispatch(updateFullScreen({ isFullScreen: true, count: 0 }));
            fullscreenSuccess = true;
            console.log("Sent fullscreen request to Electron");
          } else {
            // Web environment - use browser fullscreen API
            if (!getFullscreenElement()) {
              console.log("Requesting browser fullscreen...");
              await requestFullscreenSync(document.documentElement);
              await new Promise((resolve) => setTimeout(resolve, 100));
              if (getFullscreenElement()) {
                dispatch(updateFullScreen({ isFullScreen: true, count: 0 }));
                fullscreenSuccess = true;
                console.log("Successfully entered browser fullscreen");
              }
            } else {
              fullscreenSuccess = true;
              console.log("Already in fullscreen mode");
            }
          }
        } catch (error) {
          console.error("Fullscreen request failed:", error);
          dispatch(updateFullScreen({ isFullScreen: false, count: 0 }));
        }
      }
      if (videoDeviceId !== null) {
        stopVideo(videoDeviceId);
      }
      if (audioDeviceId !== null) {
        stopAudio(audioDeviceId);
      }

      dispatch(updateRecorderSlice({ allowRecording: true }));
      if (!fullscreenSuccess) {
        console.warn("Interview starting without fullscreen mode");
      }
    } catch (error) {
      setDevices((prev) => ({ ...prev, initialLoading: false }));
      console.warn({ error });
      toast({
        variant: "destructive",
        description: "Some error occurred during starting Interview",
      });
    }
  };
  const testMicFunc = () => {
    setMicTestError(false);
    setMicTestPhase("recording");
    setVoiceDetected(false);
    setSimilarityScore(null);
    setRecordingCountdown(10);
    setProcessingCountdown(10);
    if (!testAudioStream || !testAudioStream.active) {
      console.warn("No active audio stream found for testing!");
      toast({
        variant: "destructive",
        description:
          "No active microphone found. Please check your device settings.",
      });
      setMicTestPhase("idle");
    }
  };

  useEffect(() => {
    if (token) {
      (async () => {
        const resp = await startInterviewAPI(token);
        setDevices((prev) => ({ ...prev, initialLoading: false }));
        dispatch(
          addQuestion({
            question: resp.question,
            questionType: "Not Defined",
            audio: resp?.base64_audio,
            question_id: resp.question_id,
          })
        );
        dispatch(addTotalQuestions(Number(resp?.total_questions)));
        dispatch(updatePresignedUrl(resp.presigned_url));
      })();
    }
  }, [token]);
  const setDefaultOrMute = () => {
    if (audioDeviceId) {
      stopAudio(audioDeviceId);
    }
    dispatch(
      updateRecorderSlice({
        audioDeviceId: audioDeviceId
          ? null
          : devices.audioDevices?.[0]?.deviceId || null,
        audioDeviceName: audioDeviceId
          ? null
          : devices.audioDevices?.[0]?.label || null,
      })
    );
  };
  const setDefaultOrHideCam = () => {
    if (videoDeviceId) {
      stopVideo(videoDeviceId);
    }
    dispatch(
      updateRecorderSlice({
        videoDeviceId: videoDeviceId
          ? null
          : devices.videoDevices?.[0]?.deviceId || null,
        videoDeviceName: videoDeviceId
          ? null
          : devices.videoDevices?.[0]?.label || null,
      })
    );
  };
  const allowAllDefault = () => {
    if (!videoDeviceId || !audioDeviceId) {
      dispatch(
        updateRecorderSlice({
          audioDeviceId:
            devices.audioDevices?.[0]?.deviceId || audioDeviceId || null,
          audioDeviceName:
            devices.audioDevices?.[0]?.label || audioDeviceName || null,
          videoDeviceId:
            devices.videoDevices?.[0]?.deviceId || videoDeviceId || null,
          videoDeviceName:
            devices.videoDevices?.[0]?.label || videoDeviceName || null,
        })
      );
    }
  };
  const currentPath = usePathname();
  const onSkip = () => {};
  function toggleToast(value: boolean) {
    setShowToast(value);
  }
  useEffect(() => {
    if (token) {
      (async () => {
        const res = await getInterviewDetails(token);
        if (res) {
          dispatch(setInterviewDetails(res.data));
          // Also store questions_attempted from the response root level
          if (res.questions_attempted !== undefined) {
            localStorage.setItem('questions_attempted', String(res.questions_attempted));
          }
        }
      })();
    }
  }, [token, dispatch]);

  //   useEffect(() => {
  //   if (!token) return;

  //   const fetchDetails = async () => {
  //     try {
  //       const res = await getInterviewDetails(token);
  //       if (res?.data) {
  //         const updatedData = {
  //           ...res.data,
  //           interview_settings: {
  //             ...res.data.interview_settings,
  //             lip_sync: true,
  //           },
  //         };
  //         dispatch(setInterviewDetails(updatedData));
  //       }
  //     } catch (error) {
  //       console.error("Failed to fetch interview details:", error);
  //     }
  //   };

  //   fetchDetails();
  // }, [token, dispatch]);

  const captureFrameAsBase64 = (): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (videoRef.current && videoRef.current.readyState >= 2) {
        const canvas = document.createElement("canvas");
        canvas.width = videoRef.current.videoWidth;
        canvas.height = videoRef.current.videoHeight;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
          const base64String = canvas.toDataURL("image/jpeg").split(",")[1];
          if (base64String) {
            resolve(base64String);
          } else {
            reject(new Error("Failed to extract base64 string from data URL."));
          }
        } else {
          reject(new Error("Could not get 2D context from canvas."));
        }
      } else {
        reject(new Error("Video element is not available or not ready."));
      }
    });
  };
  useEffect(() => {
    const runCameraTest = async () => {
      try {
        const imageBase64 = await captureFrameAsBase64();
        const response = await cameraTest(imageBase64);
        // const response = {faces_detected : 1, multiple_faces : false , bg_clear : true }
        if (response && typeof response.faces_detected !== "undefined") {
          const { faces_detected, multiple_faces, bg_clear } = response;
          const faceDetected = faces_detected === 1;
          const backgroundClear = bg_clear === true && multiple_faces === false;
          const internetStable = true;
          setAnimatingChecks(true);
          setCameraTestError("");
          setTimeout(() => {
            // First: Internet stability (index 2)
            setCameraChecklistStatus((prev) => {
              const newStatus = [...prev];
              newStatus[2] = internetStable;
              return newStatus;
            });
          }, 500);
          setTimeout(() => {
            // Second: Face detection (index 1)
            setCameraChecklistStatus((prev) => {
              const newStatus = [...prev];
              newStatus[1] = faceDetected;
              return newStatus;
            });
          }, 1000);
          setTimeout(() => {
            // Third: Background check (index 3)
            setCameraChecklistStatus((prev) => {
              const newStatus = [...prev];
              newStatus[3] = backgroundClear;
              return newStatus;
            });
          }, 1500);
          setTimeout(() => {
            const allChecksPass =
              faceDetected && backgroundClear && internetStable;
            setCameraChecklistStatus((prev) => {
              const newStatus = [...prev];
              newStatus[0] = allChecksPass;
              return newStatus;
            });
            if (!faceDetected) {
              if (faces_detected === 0) {
                setCameraTestError(
                  "No face detected. Please ensure you are clearly visible and centered."
                );
              } else {
                setCameraTestError(
                  "Multiple faces detected. Please ensure only you are visible in the frame."
                );
              }
            } else if (!backgroundClear) {
              setCameraTestError(
                "Background not clear. Please ensure a plain background."
              );
            } else if (allChecksPass) {
              // All checks passed - set success immediately and clear the interval
              setIsCameraTestSuccess(true);
              if (testIntervalRef.current) {
                clearInterval(testIntervalRef.current);
                testIntervalRef.current = null;
              }
            }
            setAnimatingChecks(false);
          }, 2000);
        } else {
          setCameraTestError(
            "Camera test service is currently unavailable. Please try again."
          );
          setCameraChecklistStatus([false, false, false, false]);
        }
      } catch (error) {
        console.error("Error during camera test execution:", error);
        setCameraTestError(
          "An error occurred while testing your camera. Check your connection."
        );
        setCameraChecklistStatus([false, false, false, false]);
      }
    };
    if (isMicTestDone && !isCameraTestSuccess && !testIntervalRef.current) {
      setIsCameraTestStarted(true);
      setCameraTestError("");
      testIntervalRef.current = setInterval(runCameraTest, 3000);
    }
    return () => {
      if (testIntervalRef.current) {
        clearInterval(testIntervalRef.current);
        testIntervalRef.current = null;
      }
    };
  }, [isMicTestDone, isCameraTestSuccess]);
  useEffect(() => {
    if (isCameraTestSuccess && !isCameraTestDone) {
      const timer = setTimeout(() => {
        setIsCameraTestDone(true);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [isCameraTestSuccess, isCameraTestDone]);

  // Multi-monitor detection after camera test is completed
  useEffect(() => {
    if (isCameraTestDone) {
      // Multi-monitor detection is now handled by the permission button
      console.log(
        "Camera test done, multi-monitor detection ready for user activation"
      );
    }
  }, [isCameraTestDone]);

  // Update cheating status when multi-monitor is detected
  useEffect(() => {
    if (
      isMultiMonitor &&
      interviewDetails?.interview_settings.multiple_monitors_detection
    ) {
      updateCheatingStatus();
    }
  }, [
    isMultiMonitor,
    interviewDetails?.interview_settings.multiple_monitors_detection,
    token,
  ]);

  // New useEffects for lip sync test logic
  useEffect(() => {
    if (lipSyncTestPhase === "recording" && lipSyncRecordingCountdown > 0) {
      const timer = setTimeout(() => {
        setLipSyncRecordingCountdown((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (
      lipSyncTestPhase === "recording" &&
      lipSyncRecordingCountdown === 0
    ) {
      stopLipSyncRecordingAndProcess();
    }
  }, [lipSyncTestPhase, lipSyncRecordingCountdown]);

  useEffect(() => {
    if (lipSyncTestPhase === "processing" && lipSyncProcessingCountdown > 0) {
      const timer = setTimeout(() => {
        setLipSyncProcessingCountdown((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [lipSyncTestPhase, lipSyncProcessingCountdown]);

  const stopLipSyncRecordingAndProcess = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state === "recording"
    ) {
      mediaRecorderRef.current.stop();
    }

    if (recordingTimeoutRef.current) {
      clearTimeout(recordingTimeoutRef.current);
      recordingTimeoutRef.current = null;
    }

    setLipSyncTestPhase("processing");
    setLipSyncProcessingCountdown(10);
  };

  // const downloadVideoForDebug = (blob: Blob) => {
  //   const url = window.URL.createObjectURL(blob);
  //   const a = document.createElement("a");
  //   a.style.display = "none";
  //   a.href = url;
  //   const fileExtension = blob.type.includes('mp4') ? 'mp4' : 'webm';
  //   a.download = `lipsync-test-video.${fileExtension}`;
  //   document.body.appendChild(a);
  //   a.click();
  //   window.URL.revokeObjectURL(url);
  //   document.body.removeChild(a);
  // };

  const processLipSyncTest = async () => {
    if (audioChunksRef.current.length > 0) {
      // Get the content type that was used for recording
      const contentType =
        (mediaRecorderRef.current as any)?.uploadContentType || "video/webm";

      // Create blob with explicit type to ensure proper headers
      const videoBlob = new Blob(audioChunksRef.current, {
        type: contentType,
      });

      // downloadVideoForDebug(videoBlob);

      try {
        // Log video blob details for debugging
        console.log("Video blob details:", {
          size: videoBlob.size,
          type: videoBlob.type,
          chunks: audioChunksRef.current.length,
          firstChunkSize: audioChunksRef.current[0]?.size,
          lastChunkSize:
            audioChunksRef.current[audioChunksRef.current.length - 1]?.size,
        });

        // Add a small delay to ensure the blob is fully formed
        await new Promise((resolve) => setTimeout(resolve, 100));

        const response = await uploadLipSync(videoBlob, lipSyncUrl);
        // console.log("Upload response:", response);

        // After successful upload, test the lip sync status
        // console.log("Testing lip sync status...");
        const lipSyncResult = await testLipSync(token);
        // console.log("Lip sync test result:", lipSyncResult);

        if (lipSyncResult && lipSyncResult.sync_status === "Synced") {
          // console.log("Lip sync test passed!");
          setLipSyncTestPhase("success");
          setTimeout(() => {
            setIsLipSyncTestDone(true);
          }, 2000);
        } else {
          console.log("Lip sync test failed or not synced");
          resetLipSyncTest();
          setLipSyncTestError(true);
          setIsLipSyncTestStarted(false); // Reset to show introduction screen
          // Show error message that lips are not synced
          // toast({
          //   variant: "destructive",
          //   description: "Lip sync test failed. Your lips and audio are not synchronized. Please try again and speak clearly.",
          // });
        }
      } catch (error) {
        console.error("Error processing lip sync test:", error);

        // Try one more time with a different approach
        try {
          console.log("Retrying with different blob construction...");

          // Try creating a new blob with different parameters
          const retryBlob = new Blob(audioChunksRef.current, {
            type: 'video/webm; codecs="vp8,opus"',
          });

          const retryResponse = await uploadLipSync(retryBlob, lipSyncUrl);
          console.log("Retry upload response:", retryResponse);

          // After successful retry upload, test the lip sync status
          console.log("Testing lip sync status after retry...");
          const retryLipSyncResult = await testLipSync(token);
          console.log("Retry lip sync test result:", retryLipSyncResult);

          if (
            retryLipSyncResult &&
            retryLipSyncResult.sync_status === "Synced"
          ) {
            console.log("Retry lip sync test passed!");
            setLipSyncTestPhase("success");
            setTimeout(() => {
              setIsLipSyncTestDone(true);
            }, 2000);
          } else {
            console.log("Retry lip sync test also failed");
            resetLipSyncTest();
            setLipSyncTestError(true);
            setIsLipSyncTestStarted(false); // Reset to show introduction screen
            // toast({
            //   variant: "destructive",
            //   description: "Lip sync test failed. Your lips and audio are not synchronized. Please try again and speak clearly.",
            // });
          }
        } catch (retryError) {
          console.error("Retry also failed:", retryError);
          resetLipSyncTest();
          setLipSyncTestError(true);
          setIsLipSyncTestStarted(false); // Reset to show introduction screen
        }
      }
    } else {
      console.warn("No audio chunks available for processing");
      resetLipSyncTest();
      setLipSyncTestError(true);
      setIsLipSyncTestStarted(false); // Reset to show introduction screen
    }
    audioChunksRef.current = [];
  };

  const resetLipSyncTest = () => {
    setLipSyncTestPhase("idle");
    setLipSyncRecordingCountdown(5);
    setLipSyncProcessingCountdown(10);
  };

  // Multi-monitor detection function
  const detectMultipleMonitors = async () => {
    console.log("Starting multi-monitor detection...");

    // Check if API is available
    if (!("getScreenDetails" in window)) {
      console.log("Screen Details API not supported in this browser");
      setScreenApiAvailable(false);
      setScreenPermissionChecked(true);
      // If API is not available, allow user to continue
      return;
    }

    console.log("Screen Details API is available, attempting detection...");
    setScreenApiAvailable(true);

    try {
      // Check permission state first
      if ("permissions" in navigator && "query" in navigator.permissions) {
        console.log("Checking window-management permission state...");
        try {
          const permission = await navigator.permissions.query({
            name: "window-management" as any,
          });
          console.log("Permission state:", permission.state);

          if (permission.state === "denied") {
            console.log("Permission is denied, cannot detect monitors");
            setScreenPermissionDenied(true);
            setScreenPermissionChecked(true);
            return;
          }
        } catch (permError) {
          console.log("Permission query failed:", permError);
          // Continue anyway as the API might still work
        }
      }

      // Try to get screen details
      console.log("Calling getScreenDetails()...");
      const screenDetails = await (window as any).getScreenDetails();

      setScreenCount(screenDetails.screens.length);
      setIsMultiMonitor(screenDetails.screens.length > 1);
      setScreenPermissionDenied(false);
      setScreenPermissionChecked(true);

      console.log("Multi-monitor status:", screenDetails.screens.length > 1);

      return;
    } catch (error) {
      console.log("getScreenDetails() failed:", error);

      const err = error as Error;
      console.log("Error type:", err.name);
      console.log("Error message:", err.message);

      // Just log errors, don't show user notifications
      if (err.name === "NotAllowedError") {
        console.log("Permission denied for getScreenDetails()");
        setScreenPermissionDenied(true);
        setScreenPermissionChecked(true);
      } else if (err.name === "SecurityError") {
        console.log("Security error - user activation may be required");
        setScreenPermissionDenied(true);
        setScreenPermissionChecked(true);
      } else {
        console.log("Other error occurred:", error);
        setScreenPermissionDenied(true);
        setScreenPermissionChecked(true);
      }
    }
  };

  // Function to post cheating status for multiple monitors
  const updateCheatingStatus = async () => {
    try {
      if (
        interviewDetails?.interview_settings.multiple_monitors_detection &&
        isMultiMonitor
      ) {
        const data = await postCheatingType(token, "MULTIPLE_MONITORS");
        localStorage.setItem("cheatingStatus", JSON.stringify(data));
      }
    } catch (error) {
      console.error("Error posting MULTIPLE_MONITORS cheating type:", error);
    }
  };

  useEffect(() => {
    if (lipSyncTestPhase === "recording" && testAudioStream) {
      // Combine audio and video streams for lip sync test
      let combinedStream: MediaStream | null = null;
      if (
        videoRef.current &&
        videoRef.current.srcObject instanceof MediaStream
      ) {
        const videoStream = videoRef.current.srcObject;
        const videoTrack = videoStream.getVideoTracks()[0];
        const audioTrack = testAudioStream.getAudioTracks()[0];

        // Log track settings for debugging
        console.log("Video track settings:", videoTrack.getSettings());
        console.log("Audio track settings:", audioTrack.getSettings());

        combinedStream = new MediaStream([audioTrack, videoTrack]);
      } else {
        console.warn("Video stream not available for lip sync test");
        resetLipSyncTest();
        setLipSyncTestError(true);
        return;
      }

      audioChunksRef.current = [];
      try {
        // Try MP4 first if supported, as it's more universally supported by ffmpeg
        const supportedMimeTypes = [
          // 'video/mp4; codecs="avc1.424028,mp4a.40.2"', // H.264 + AAC (most compatible)
          // 'video/mp4',                                 // Default MP4
          'video/webm; codecs="vp8,opus"', // VP8 video + Opus audio
          'video/webm; codecs="vp9,opus"', // VP9 video + Opus audio
          "video/webm", // Default WebM
        ];

        let selectedMimeType = "video/webm";
        let contentType = "video/webm";

        // Find the first supported MIME type
        for (const mimeType of supportedMimeTypes) {
          if (MediaRecorder.isTypeSupported(mimeType)) {
            selectedMimeType = mimeType;
            // Extract base content type for upload
            contentType = mimeType.split(";")[0];
            console.log("Using MIME type:", mimeType);
            break;
          }
        }

        // More conservative settings for better compatibility
        const options: MediaRecorderOptions = {
          mimeType: selectedMimeType,
          videoBitsPerSecond: 300000, // Lower bitrate for stability
          audioBitsPerSecond: 32000, // Lower audio bitrate
        };

        mediaRecorderRef.current = new MediaRecorder(combinedStream, options);

        // Store content type for upload
        (mediaRecorderRef.current as any).uploadContentType = contentType;

        mediaRecorderRef.current.ondataavailable = (event) => {
          if (event.data.size > 0) {
            console.log("Recording chunk size:", event.data.size);
            audioChunksRef.current.push(event.data);
          }
        };

        mediaRecorderRef.current.onerror = (event) => {
          console.error("MediaRecorder error:", event);
          resetLipSyncTest();
          setLipSyncTestError(true);
        };

        mediaRecorderRef.current.onstop = () => {
          console.log("Recording stopped, processing...");
          processLipSyncTest();
        };

        // Use larger chunk intervals to create more complete video segments
        mediaRecorderRef.current.start(1000);

        recordingTimeoutRef.current = setTimeout(() => {
          if (
            mediaRecorderRef.current &&
            mediaRecorderRef.current.state !== "inactive"
          ) {
            stopLipSyncRecordingAndProcess();
          }
        }, 5000); // Record for 5 seconds
      } catch (error) {
        console.error(
          "Error setting up MediaRecorder for lip sync test:",
          error
        );
        toast({
          variant: "destructive",
          description:
            "Could not start lip sync test. Please try another device.",
        });
        resetLipSyncTest();
      }
    }
    return () => {
      if (recordingTimeoutRef.current) {
        clearTimeout(recordingTimeoutRef.current);
        recordingTimeoutRef.current = null;
      }
      if (
        mediaRecorderRef.current &&
        mediaRecorderRef.current.state !== "inactive"
      ) {
        try {
          mediaRecorderRef.current.stop();
        } catch (error) {
          console.error("Error stopping MediaRecorder:", error);
        }
      }
    };
  }, [lipSyncTestPhase, testAudioStream, toast]);

  const testLipSyncFunc = () => {
    setLipSyncTestError(false);
    setLipSyncTestPhase("recording");
    setLipSyncRecordingCountdown(5);
    setLipSyncProcessingCountdown(10);
    if (!testAudioStream || !testAudioStream.active) {
      console.warn("No active audio stream found for lip sync testing!");
      toast({
        variant: "destructive",
        description:
          "No active microphone found. Please check your device settings.",
      });
      setLipSyncTestPhase("idle");
    }
    // Video stream check is handled in the recording useEffect
  };

  // useEffect(() => {
  //     if (window && window.innerHeight && window.innerWidth) {
  //       dispatch(
  //         updateScreenSize({
  //           width: window.innerWidth,
  //           height: window.innerHeight,
  //         })
  //       );
  //     }
  //     // console.log("inner",window.innerWidth , window.innerHeight)
  //   }, [window]);

  useEffect(() => {
    (async () => {
      if (interviewDetails && token) {
        const response = await getLipSyncUploadUrl(token);

        console.log("url", response);

        if (response && response.status == "success") {
          setLipSyncUrl(response.url);
        }
      }
    })();
  }, [interviewDetails, token]);
  let testSection = null;

  // Helper function to check if screen permission is required and granted
  const isScreenPermissionRequired =
    interviewDetails?.interview_settings.multiple_monitors_detection &&
    screenApiAvailable;
  const isScreenPermissionGranted =
    !screenPermissionDenied && screenPermissionChecked;

  if (
    // !audioDeviceId ||
    // !videoDeviceId ||
    // !speakerDeviceId ||
    // (isScreenPermissionRequired && !isScreenPermissionGranted)
    !permissionsGranted
  ) {
    testSection = (
      <div className="max-w-[400px]">
        <div className="flex-col justify-start items-center gap-3 flex mt-20">
          <p className="w-full text-center text-gray-800 text-2xl font-bold font-inter tracking-tight">
            {!audioDeviceId || !videoDeviceId || !speakerDeviceId
              ? "Please allow microphone and camera permission."
              : "Please allow screen detection permission for security."}
          </p>
          <p className="w-[20.5rem] text-center text-zinc-500 text-sm font-normal font-inter leading-tight">
            {!audioDeviceId || !videoDeviceId || !speakerDeviceId
              ? "You can see the popup on the top left for the browser after clicking the button below."
              : "Screen detection permission is required for interview security. Please allow when prompted."}
          </p>
        </div>
        <div className="flex flex-col items-center gap-4 w-full mt-8">
          <div className="relative group">
            <div className="absolute top-1 left-1 w-[200px] h-12 border border-blue-500 rounded-xl group-hover:top-[0.313rem] group-hover:left-[0.313rem]"></div>
            <button
              className="relative h-12 text-white font-semibold text-base rounded-xl transition-all duration-150
                focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50
                active:translate-x-0.5 active:translate-y-0.5 shadow-lg w-[200px]
                before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500 hover:before:translate-x-52"
              style={{
                background: "linear-gradient(90deg, #2970EA 0%, #1B4AEF 100%)",
              }}
              onClick={handleRequestPermissions}
            >
              Allow permissions
            </button>
          </div>
        </div>
      </div>
    );
  } else if (!isMicTestDone) {
    testSection = (
      <>
        <div className="w-[506px] h-auto mx-auto bg-white rounded-2xl p-8 border border-gray-100 shadow-[0px_4px_1px_0px_#00000040]">
          <div className="text-left mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2 font-inter">
              Testing your Microphone
            </h2>
            <p className="text-sm text-gray-500 font-inter">
              Read the below sentence clearly:
            </p>
          </div>
          <div className="mb-6">
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-400 font-inter leading-relaxed">
                {testPhrase}
              </p>
            </div>
          </div>
          <div className="space-y-4">
            {micTestPhase === "idle" ? (
              <div className="flex justify-center">
                <button
                  onClick={testMicFunc}
                  className="w-[144px] h-[48px] bg-white border-2 border-blue-500 text-blue-600 rounded-lg py-3 px-6 font-inter text-base font-medium hover:bg-blue-50 transition-colors duration-200"
                >
                  Speak Now
                </button>
              </div>
            ) : micTestPhase === "recording" ? (
              <div className="flex justify-center">
                <span className="text-lg font-medium bg-gradient-to-r from-[#2970EA] to-[#1B4AEF] bg-clip-text text-transparent">
                  {recordingCountdown}s
                </span>
                <div className="relative w-6 h-6 ml-4">
                  <div
                    className="absolute inset-0 rounded-full animate-spin"
                    style={{
                      background:
                        "conic-gradient(from 180deg at 50% 50%, #1E31CA 0deg, rgba(30, 49, 202, 0) 360deg)",
                    }}
                  />
                  <div className="absolute inset-1 bg-white rounded-full" />
                </div>
              </div>
            ) : micTestPhase === "processing" ? (
              <div className="flex justify-center">
                <div className="relative w-6 h-6 ml-4">
                  <div
                    className="absolute inset-0 rounded-full animate-spin"
                    style={{
                      background:
                        "conic-gradient(from 180deg at 50% 50%, #1E31CA 0deg, rgba(30, 49, 202, 0) 360deg)",
                    }}
                  />
                  <div className="absolute inset-1 bg-white rounded-full" />
                </div>
              </div>
            ) : micTestPhase === "success" ? (
              <>
                <div className="flex items-center justify-center mb-4">
                  {similarityScore && similarityScore > 0.7 && (
                    <Image
                      src={likeImage}
                      width={24}
                      height={24}
                      alt="success"
                    />
                  )}
                </div>
              </>
            ) : null}
          </div>
        </div>
        {micTestPhase == "idle" && (
          <div className=" flex items-center mt-5 w-[90%] mx-auto gap-2.5 bg-[#FFFDE8] px-3 py-2 rounded-md">
            <Info className="w-5 h-5 text-[#BEAF10]" />
            <p className="text-sm font-medium text-[#BEAF10] leading-5">
              Please ensure that you are ready to speak clearly and audibly
              before beginning.
            </p>
          </div>
        )}
        {micTestPhase === "success" && (
          <p className="flex w-[462px] h-[44px] mx-auto items-center gap-[9px] text-[#40C057] text-sm font-inter bg-[#40C0571A] rounded-[8px] p-[10px] mt-5">
            <div className="flex items-center gap-1">
              <Image src={checkImage} width={24} height={24} alt="success" />
              <span className="whitespace-nowrap">
                Looks good! You&apos;re ready to begin.
              </span>
            </div>
          </p>
        )}
        {micTestError && (
          <p className="flex w-[462px] h-[44px] mx-auto justify-center items-center gap-[9px] text-red-500 text-sm font-inter bg-[#D11B1B1A] rounded-[8px] p-[10px] mt-5">
            <div className="flex items-center gap-1">
              <Image src={warnningImage} width={24} height={24} alt="warning" />
              <span className="whitespace-nowrap">
                We couldn&apos;t detect your voice. Please speak clearly into
                the mic.
              </span>
            </div>
          </p>
        )}
      </>
    );
  } else if (!isCameraTestSuccess) {
    testSection = (
      <div className="w-[506px] h-auto mx-auto bg-white rounded-2xl p-8 border border-gray-100 shadow-[0px_4px_1px_0px_#00000040]">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 font-inter">
            Testing your camera
          </h2>
          <p className="text-sm text-gray-500 font-inter">
            We&apos;re testing your camera now please make sure you follow these
            essential checks
          </p>
        </div>
        <div className="flex flex-col gap-3 mt-6">
          {cameraChecklist.map((item, idx) => (
            <motion.div
              key={idx}
              className={`flex items-center px-4 py-3 rounded-lg border shadow-sm transition-all duration-500 ${
                cameraChecklistStatus[idx]
                  ? "border-green-400 bg-green-50"
                  : "border-gray-200 bg-white"
              }`}
              initial={{ opacity: 0.7, scale: 0.98 }}
              animate={{
                opacity: 1,
                scale: cameraChecklistStatus[idx] ? 1.02 : 1,
                borderColor: cameraChecklistStatus[idx] ? "#68D391" : "#E2E8F0",
                backgroundColor: cameraChecklistStatus[idx]
                  ? "#F0FFF4"
                  : "#FFFFFF",
              }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
                scale: { duration: 0.3 },
              }}
            >
              <motion.span
                className="mr-3"
                animate={{
                  scale: cameraChecklistStatus[idx] ? [1, 1.2, 1] : 1,
                  rotate: cameraChecklistStatus[idx] ? [0, 5, 0] : 0,
                }}
                transition={{
                  duration: 0.6,
                  ease: "easeOut",
                  delay: cameraChecklistStatus[idx] ? 0.1 : 0,
                }}
              >
                {cameraChecklistStatus[idx] ? (
                  <motion.svg
                    width="20"
                    height="20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <circle cx="10" cy="10" r="10" fill="#40C057" />
                    <motion.path
                      d="M6 10.5l2.5 2L14 8"
                      stroke="#fff"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    />
                  </motion.svg>
                ) : (
                  <svg
                    width="20"
                    height="20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="10" cy="10" r="10" fill="#FF6B6B" />
                    <path
                      d="M7 7l6 6M13 7l-6 6"
                      stroke="#fff"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </motion.span>
              <motion.span
                className={`text-sm font-inter transition-colors duration-300 ${
                  cameraChecklistStatus[idx]
                    ? "text-green-700 font-medium"
                    : "text-red-600"
                }`}
                animate={{
                  color: cameraChecklistStatus[idx] ? "#047857" : "#DC2626",
                  fontWeight: cameraChecklistStatus[idx] ? 500 : 400,
                }}
                transition={{ duration: 0.3 }}
              >
                {item}
              </motion.span>
            </motion.div>
          ))}
        </div>
        {isCameraTestStarted && !isCameraTestSuccess && (
          <div className="flex justify-center mt-6">
            <div className="relative w-6 h-6">
              <div
                className="absolute inset-0 rounded-full animate-spin"
                style={{
                  background:
                    "conic-gradient(from 180deg at 50% 50%, #1E31CA 0deg, rgba(30, 49, 202, 0) 360deg)",
                }}
              />
              <div className="absolute inset-1 bg-white rounded-full" />
            </div>
          </div>
        )}
        {/* {cameraTestError && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm font-inter text-center">{cameraTestError}</p>
          </div>
        )} */}
      </div>
    );
  } else if (!isCameraTestDone) {
    testSection = (
      <>
        <motion.div
          className="w-[506px] h-auto mx-auto bg-white rounded-2xl p-8 border border-gray-100 shadow-[0px_4px_1px_0px_#00000040]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="text-left mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 font-inter">
              Testing Your Camera
            </h2>
            <p className="text-sm text-gray-500 font-inter">
              We&apos;re testing your camera now please make sure you follow
              these 5 essential checks
            </p>
          </div>
          <div className="mt-4 flex justify-center items-center">
            <Image src={likeImage} width={24} height={24} alt="success" />
          </div>
        </motion.div>
        {cameraChecklistStatus[2] === true &&
          cameraChecklistStatus[3] === true && (
            <motion.p
              className="flex w-[462px] h-[44px] mx-auto items-center gap-[9px] text-[#40C057] text-sm font-inter bg-[#40C0571A] rounded-[8px] p-[10px] mt-5"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="flex items-center gap-1">
                <Image src={checkImage} width={24} height={24} alt="success" />
                <span className="whitespace-nowrap">
                  Looks good! You&apos;re ready to begin.
                </span>
              </div>
            </motion.p>
          )}
      </>
    );
  } else if (
    interviewDetails?.interview_settings.lip_sync &&
    !isLipSyncTestStarted
  ) {
    // Lip Sync Test Introduction Screen
    testSection = (
      <div className="w-[506px] h-auto mx-auto bg-white rounded-2xl p-8 border border-gray-100 shadow-[0px_4px_1px_0px_#00000040]">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 font-inter">
            Testing your Lip Sync
          </h2>
          <p className="text-sm text-gray-500 font-inter">
            Please read the following phrase clearly in front of the camera:
          </p>
        </div>
        <div className="mb-6">
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <p className="text-sm text-gray-400 font-inter leading-relaxed">
              {lipSyncTestPhrase}
            </p>
          </div>
        </div>
        <div className="flex justify-center">
          <button
            onClick={() => {
              setLipSyncTestError(false);
              setIsLipSyncTestStarted(true);
              testLipSyncFunc();
            }}
            className="w-[144px] h-[48px] bg-white border-2 border-blue-500 text-blue-600 rounded-lg py-3 px-6 font-inter text-base font-medium hover:bg-blue-50 transition-colors duration-200"
          >
            Start Test
          </button>
        </div>
      </div>
    );

    // Add error message outside the box
    if (lipSyncTestError) {
      testSection = (
        <>
          {testSection}
          <p className="flex w-[462px] h-[44px] mx-auto justify-center items-center gap-[9px] text-red-500 text-sm font-inter bg-[#D11B1B1A] rounded-[8px] p-[10px] mt-5">
            <div className="flex items-center gap-1">
              <Image src={warnningImage} width={24} height={24} alt="warning" />
              <span className="whitespace-nowrap">
                Lip sync failed - lips and audio not synchronized.
              </span>
            </div>
          </p>
        </>
      );
    }
  } else if (
    interviewDetails?.interview_settings.lip_sync &&
    !isLipSyncTestDone
  ) {
    // Lip Sync Test In Progress Screen
    testSection = (
      <>
        <div className="w-[506px] h-auto mx-auto bg-white rounded-2xl p-8 border border-gray-100 shadow-[0px_4px_1px_0px_#00000040]">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2 font-inter">
              Testing your Lip Sync
            </h2>
            <p className="text-sm text-gray-500 font-inter">
              Please read the following phrase clearly in front of the camera:
            </p>
          </div>
          <div className="mb-6">
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-400 font-inter leading-relaxed">
                {lipSyncTestPhrase}
              </p>
            </div>
          </div>
          <div className="space-y-4">
            {lipSyncTestPhase === "recording" ? (
              <div className="flex justify-center">
                <span className="text-lg font-medium bg-gradient-to-r from-[#2970EA] to-[#1B4AEF] bg-clip-text text-transparent">
                  {lipSyncRecordingCountdown}s
                </span>
                <div className="relative w-6 h-6 ml-4">
                  <div
                    className="absolute inset-0 rounded-full animate-spin"
                    style={{
                      background:
                        "conic-gradient(from 180deg at 50% 50%, #1E31CA 0deg, rgba(30, 49, 202, 0) 360deg)",
                    }}
                  />
                  <div className="absolute inset-1 bg-white rounded-full" />
                </div>
              </div>
            ) : lipSyncTestPhase === "processing" ? (
              <div className="flex justify-center">
                <div className="relative w-6 h-6 ml-4">
                  <div
                    className="absolute inset-0 rounded-full animate-spin"
                    style={{
                      background:
                        "conic-gradient(from 180deg at 50% 50%, #1E31CA 0deg, rgba(30, 49, 202, 0) 360deg)",
                    }}
                  />
                  <div className="absolute inset-1 bg-white rounded-full" />
                </div>
              </div>
            ) : lipSyncTestPhase === "success" ? (
              <div className="flex items-center justify-center mb-4">
                <Image src={likeImage} width={24} height={24} alt="success" />
              </div>
            ) : null}
          </div>
        </div>
        {lipSyncTestPhase === "success" && (
          <p className="flex w-[462px] h-[44px] mx-auto items-center gap-[9px] text-[#40C057] text-sm font-inter bg-[#40C0571A] rounded-[8px] p-[10px] mt-5">
            <div className="flex items-center gap-1">
              <Image src={checkImage} width={24} height={24} alt="success" />
              <span className="whitespace-nowrap">
                Lip sync test successful!
              </span>
            </div>
          </p>
        )}
      </>
    );
  } else {
    // Final success screen - only show when all tests are complete
    testSection = (
      <>
        <motion.div
          className="flex flex-col items-center justify-center text-center w-[506px] h-auto mx-auto bg-white rounded-2xl p-8 border border-gray-100 shadow-[0px_4px_1px_0px_#00000040]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.h2
            className="text-3xl font-semibold text-gray-900 mb-2 font-inter"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            All set to begin!
          </motion.h2>
          <motion.p
            className="text-base text-[#1A2233] font-inter mb-5"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {interviewDetails?.interview_settings.lip_sync
              ? "Your camera, microphone, and lip sync are working fine."
              : "Your camera and microphone are working fine."}
          </motion.p>

          <motion.div
            className="relative group"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <div className="absolute top-1 left-1 w-[280px] h-[48px] border border-blue-500 rounded-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem]"></div>
            <motion.button
              className="relative w-[280px] h-[48px] text-white rounded-lg font-inter text-base font-medium transition-all duration-200 overflow-hidden
                focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50 active:translate-x-0.5 active:translate-y-0.5 shadow-lg"
              style={{
                background: "linear-gradient(90deg, #2970EA 0%, #1B4AEF 100%)",
              }}
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              whileTap={{ scale: 0.98 }}
              onClick={startBtnClickFunc}
            >
              <div className="absolute left-0 top-0 h-[48px] w-6 bg-white opacity-30 rotate-6 -translate-x-12 transition-transform duration-500 group-hover:translate-x-72"></div>
              Proceed to Interview
            </motion.button>
          </motion.div>
          <motion.p
            className="text-xs text-gray-400 font-inter max-w-[469px] leading-relaxed mt-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            Interview will launch in full screen mode. Do not exit full screen
            or press ESC key during the interview.
          </motion.p>
        </motion.div>
      </>
    );
  }

  let helperSection = null;
  // if (permissionsGranted && !isMicTestDone) {
  //   helperSection = (
  //     <>
  //       {micTestPhase === "idle" ? (
  //         <div className=" flex items-center gap-2.5 bg-[#FFFDE8] px-3 py-2 rounded-md">
  //           <Info className="w-5 h-5 text-[#BEAF10]" />
  //           <p className="text-sm font-medium text-[#BEAF10] leading-5">
  //             Please ensure that you are ready to speak clearly and audibly
  //             before beginning.
  //           </p>
  //         </div>
  //       ) : micTestPhase === "recording" ? (
  //         // show voice not recognized here with red info box
  //         <div className=" flex items-center gap-2.5 bg-[#FFFDE8] px-3 py-2 rounded-md">
  //           <Info className="w-5 h-5 text-[#BEAF10]" />
  //           <p className="text-sm font-medium text-[#] leading-5">
  //             Please ensure that you are ready to speak clearly and audibly
  //             before beginning.
  //           </p>
  //         </div>
  //       ) : micTestPhase === "success" ? (
  //         <div className=" flex w-fit items-center gap-2.5 bg-[#40C0571A] px-3 py-2 rounded-md">
  //           <Info className="w-5 h-5 text-[#40C0571A]" />
  //           <p className="text-sm font-medium text-[#40C057] leading-5">
  //             Looks good! You're ready to begin.
  //           </p>
  //         </div>
  //       ) : null}
  //     </>
  //   );
  // } else {
  //   helperSection = null;
  // }

  return (
    <>
      {/* <div className="absolute bottom-0 right-0 z-999">
    <span>width {window.innerWidth}</span>
    <span>height {window.innerHeight} </span>
    <span>outer height : {window.outerHeight -window.innerHeight }</span>
  </div> */}
      <div className="block md:hidden min-w-[1100px]">
        <div className=" fixed inset-0 flex justify-center items-center">
          <div className="relative w-full   border  flex flex-col justify-center pt-8">
            <Image
              src={background}
              alt="Background Image"
              className="w-full  object-cover z-0"
            />
            <div className="absolute inset-0 flex flex-col justify-center items-center z-10">
              <h2 className="text-blue-500 text-2xl font-helvetica-neue mt-14">
                Access Restricted!
              </h2>
              <Image
                src={restricted}
                alt="Restriction Image"
                className="mt-14 mb-14"
              />
              <p className="text-center font-helvetica-neue ps-4 pe-4">
                This interview can only be completed in a laptop. Please switch
                to a laptop to continue.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden md:block">
        <InterviewTopBar
          interviewDetails={interviewDetails}
          currentPath={currentPath}
          onSkip={onSkip}
          className={cn(
            currentPath === "/interview" || currentPath === "/start-assessment"
              ? "bg-white"
              : currentPath === "/assessment"
              ? "bg-transparent"
              : "bg-neutral-50"
          )}
        />
        <div className=" flex mt-10 gap-6 justify-start  max-w-[90rem] mx-auto p-10">
          <div className="flex flex-col gap-4">
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0px_4px_1px_0px_#00000040]">
              <div className="h-[27.777vw] max-h-[25rem] aspect-[1.76] bg-black relative rounded-lg">
                <p className="absolute z-[1] top-4 left-5 text-white text-sm font-normal font-inter leading-tight">
                  {name}
                </p>
                <div className="bg-blue-500 absolute bottom-5 left-5 z-[1] rounded-full size-6 flex justify-center items-center gap-0.5">
                  <div
                    className={cn(
                      "w-1 rounded-full transition-all duration-300 bg-white",
                      isSpeaking ? "h-2.5" : "h-1"
                    )}
                  />
                  <div
                    className={cn(
                      "w-1 rounded-full transition-all duration-300 bg-white",
                      isSpeaking ? "h-4" : "h-1"
                    )}
                  />
                  <div
                    className={cn(
                      "w-1 rounded-full transition-all duration-300 bg-white",
                      isSpeaking ? "h-2.5" : "h-1"
                    )}
                  />
                </div>
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  className="absolute left-0 top-0 h-[27.777vw] max-h-[25rem] aspect-[1.76] rounded-lg"
                ></video>
                <div className="absolute bottom-6 left-[calc(50%-5.25rem)] flex gap-[0.9375rem]">
                  <button
                    disabled={startLoading}
                    onClick={setDefaultOrMute}
                    className={cn(
                      "w-14 h-14 rounded-full border border-white flex justify-center items-center cursor-pointer relative",
                      audioDeviceId
                        ? "bg-white text-[#2E6BE5]"
                        : "bg-red-500 text-white"
                    )}
                  >
                    {!audioDeviceId && (
                      <span className="absolute left-6 top-3 text-2xl -rotate-45">
                        |
                      </span>
                    )}
                    <MicrophoneIcon className="h-6 w-6" />
                  </button>
                  <button
                    disabled={startLoading}
                    onClick={setDefaultOrHideCam}
                    className={cn(
                      "w-14 h-14 rounded-full border border-white flex justify-center items-center cursor-pointer relative",
                      videoDeviceId
                        ? "bg-white text-[#2E6BE5]"
                        : "bg-red-500 text-white"
                    )}
                  >
                    {!videoDeviceId && (
                      <span className="absolute left-6 top-3 text-2xl -rotate-45">
                        |
                      </span>
                    )}
                    <VideoCameraIcon className="h-6 w-6" />
                  </button>
                </div>
              </div>
              {audioDeviceId && videoDeviceId && speakerDeviceId && (
                <div className="flex justify-center gap-4 items-center mx-auto mt-7">
                  <DeviceOptionsDropdown
                    Icon={MicrophoneIcon}
                    text={audioDeviceName ?? "No device selected"}
                    arr={devices.audioDevices}
                    onChange={selectAudioDevice}
                    selectedDeviceId={audioDeviceId}
                  />
                  <DeviceOptionsDropdown
                    Icon={SpeakerWaveIcon}
                    text={speakerDeviceName ?? "No device selected"}
                    arr={devices.speakerDevices}
                    onChange={selectSpeakerDevice}
                    selectedDeviceId={speakerDeviceId}
                  />
                  <DeviceOptionsDropdown
                    Icon={VideoCameraIcon}
                    text={videoDeviceName ?? "No device selected"}
                    arr={devices.videoDevices}
                    onChange={selectVideoDevice}
                    selectedDeviceId={videoDeviceId}
                  />
                </div>
              )}
            </div>
          </div>
          {initialLoading ? (
            <div className="w-[23.5rem] h-48 flex justify-center items-center">
              <CustomSpinner className="text-gray-200 dark:text-gray-600 fill-blue-600" />
            </div>
          ) : (
            <div className="">
              <div className="w-full h-full flex-col justify-start items-center gap-8 ">
                {testSection}
                {/* <div className="mt-5 w-[90%] mx-auto">{helperSection}</div> */}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
export default InterviewPermissions;