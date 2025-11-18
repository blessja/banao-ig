"use client";

import banaologo from "@/assets/banao-logo.png";
import { motion } from 'framer-motion';

import { addQuestion, updateRecorderSlice } from "@/store/slices/recorderSlice";
import { MainState } from "@/store/store";
import { CustomSpinner } from "@/svg";

import { SpeakerWaveIcon } from "@heroicons/react/24/solid";
import { MicrophoneIcon, VideoCameraIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import { FC, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import DeviceOptionsDropdown from "./DeviceOptionsDropdown";
import { cn } from "@/utils/cn";
import Button from "../Button/Button";
import { useAudioAnalyzer } from "@/utils/audioanalyzer";
import { startInterviewAPI } from "@/services/interview";
import { useToast } from "../ui/use-toast";
import { useRouter, useSearchParams } from "next/navigation";
import { updateFullScreen } from "@/store/slices/otherSlice";
import AssessmentTopBar from "./AssessmentTopBar";
import { setInitialDataFailed, setInitialDataLoading, setInitialDataSuccess } from "@/store/slices/assessmentSlice";
import { assessment_detail, get_assessment_index, get_assessment_question } from "@/services/assessment";
import { AssessmentDetailsData } from "@/services/interface";

interface InterviewPermissionsProps {
  // name: string;
  // token: string;
  start?: () => void;
  // email:string
}

type devicesState = {
  audioDevices: MediaDeviceInfo[];
  videoDevices: MediaDeviceInfo[];
  speakerDevices: MediaDeviceInfo[];
  audioCheck: boolean;
  videoCheck: boolean;
  startLoading: boolean;
  allowPermissionLoading: boolean;
  permissionGranted: boolean;
};

const initialDevices: devicesState = {
  audioDevices: [],
  videoDevices: [],
  speakerDevices: [],
  audioCheck: false,
  videoCheck: false,
  startLoading: false,
  allowPermissionLoading: false,
  permissionGranted: false,
};

const InterviewPermissions: FC<InterviewPermissionsProps> = ({
  // name,
  start,
  //token,
  //email
}) => {
  const pushRouter = useRouter();
  const [devices, setDevices] = useState<devicesState>(initialDevices);
  const [testAudioStream, setTestAudioStream] = useState<MediaStream | null>(
    null
  );
  const { startLoading, allowPermissionLoading, permissionGranted } = devices;
  const isSpeaking = useAudioAnalyzer(testAudioStream, startLoading);
  const [fullscreenAttempted, setFullscreenAttempted] = useState(false);
  const searchParams = useSearchParams()
  const name = searchParams.get("name")
  const token = searchParams.get("token")
  const videoRef = useRef<HTMLVideoElement | null>(null);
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
  const [assessmentDetails, setAssessmentDetails] = useState<AssessmentDetailsData | null>(null)
  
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
            alert("Some errors occured during accepting that audio device");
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
            alert("Some errors occured during accepting that video device");
          });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audioDeviceId, videoDeviceId]);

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

  const getFullscreenElement = () => {
    return (
      document.fullscreenElement ||
      (document as any).webkitFullscreenElement ||
      (document as any).mozFullScreenElement ||
      (document as any).msFullscreenElement
    );
  };

  const isFullscreenSupported = () => {
    return !!(
      document.documentElement.requestFullscreen ||
      (document.documentElement as any).webkitRequestFullscreen ||
      (document.documentElement as any).mozRequestFullScreen ||
      (document.documentElement as any).msRequestFullscreen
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
      return Promise.reject(new Error('Fullscreen API not supported'));
    }
  };

const startBtnClickFunc = async () => {
  try {
    setDevices((prev) => ({ ...prev, startLoading: true }));
    if (videoDeviceId !== null) {
      stopVideo(videoDeviceId);
    }
    if (audioDeviceId !== null) {
      stopAudio(audioDeviceId);
    }

    let fullscreenSuccess = false;

    if (assessmentDetails?.assessment_settings?.full_screen_mode) {
      if (!fullscreenAttempted && isFullscreenSupported()) {
        setFullscreenAttempted(true);

        try {
          if (!getFullscreenElement()) {
            console.log("Requesting fullscreen...");
            await requestFullscreenSync(document.documentElement);

            await new Promise(resolve => setTimeout(resolve, 100));

            if (getFullscreenElement()) {
              dispatch(updateFullScreen({ isFullScreen: true, count: 0 }));
              fullscreenSuccess = true;
              console.log("Successfully entered fullscreen");
            }
          } else {
            fullscreenSuccess = true;
            console.log("Already in fullscreen mode");
          }
        } catch (error) {
          console.error("Fullscreen request failed:", error);
          dispatch(updateFullScreen({ isFullScreen: false, count: 0 }));
        }
      }
    } else {
      // If fullscreen is not required, mark as successful
      fullscreenSuccess = true;
      console.log("Fullscreen not required for this assessment");
    }

    // const resp = await startInterviewAPI(token);
    setDevices((prev) => ({ ...prev, startLoading: false }));
    //   dispatch(
    //     addQuestion({ question: resp.question, questionType: "Not Defined" })
    //   );

    dispatch(updateRecorderSlice({ allowRecording: true }));
    // start?.();
    // pushRouter.push(`/start-assessment?token=${token}&email=${email}&name=${name}`);
  } catch (error) {
    setDevices((prev) => ({ ...prev, startLoading: false }));
    console.warn({ error });
    toast({
      variant: "destructive",
      description: "Some error occurred during starting the Assessment",
    });
  }
};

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

  const allowAllDefault = async () => {
    try {
      setDevices((prev) => ({ ...prev, allowPermissionLoading: true }));

      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });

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
            permissionGranted: true,
            allowPermissionLoading: false,
          }));

          dispatch(
            updateRecorderSlice({
              audioDeviceId: audioDevices[0]?.deviceId || null,
              audioDeviceName: audioDevices[0]?.label || null,
              videoDeviceId: videoDevices[0]?.deviceId || null,
              videoDeviceName: videoDevices[0]?.label || null,
              speakerDeviceId: speakerDevices[0]?.deviceId || null,
              speakerDeviceName: speakerDevices[0]?.label || null,
            })
          );

          stream.getTracks().forEach((track) => track.stop());
        })
        .catch((err) => {
          console.log({ err });
          setDevices((prev) => ({ ...prev, allowPermissionLoading: false }));
        });
    } catch (error) {
      console.log({ error });
      setDevices((prev) => ({ ...prev, allowPermissionLoading: false }));
      alert("Please allow video & audio recording to run the app");
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (token) {
        const prefetchData = async () => {
          dispatch(setInitialDataLoading());
          try {
            const indexResponse = await get_assessment_index(token);

            if (indexResponse.assessment_completed) {
              dispatch(setInitialDataSuccess({
                question: null,
                index: indexResponse.index || 0,
                isCompleted: true,
                isCodingRoundCompleted: indexResponse.coding_round_completed || false,
              }));
              return;
            }

            const index = indexResponse.index;
            if (index === undefined || index === null) {
              throw new Error("Failed to get assessment index.");
            }

            const questionResponse = await get_assessment_question(token, index);
            if (!questionResponse || !questionResponse.question) {
              throw new Error("Failed to fetch question.");
            }

            dispatch(setInitialDataSuccess({
              question: questionResponse.question,
              index: index,
              isCompleted: false,
              isCodingRoundCompleted: false,
            }));

          } catch (error) {
            console.error("Pre-fetch failed:", error);
            dispatch(setInitialDataFailed());
          }
        };

        prefetchData();
      }
    }
  }, [token]);

      useEffect(() => {
          if (token) {
              (async () => {
                  try {
                      const response = await assessment_detail(token)
                      // console.log("res::", response)
                      if (response)
                          setAssessmentDetails(response.data)
                  } catch (error) {
                      console.error("error getting assessment details")
                  }
              })()
          }
      }, [token])

return (
  <>
    {/* Top Bar */}
    <div className="hidden lg:flex w-[calc(100%-2rem)] px-14 py-6 ml-4 sticky top-4 rounded-lg justify-between items-center z-10 h-[4.5rem] mb-5 bg-white">
      <div className="flex gap-3 items-center justify-center">
        <p className="bg-gradient-to-r from-purple-700 to-teal-400 inline-block text-transparent bg-clip-text text-xl font-normal font-helvetica-neue leading-snug">
          InterviewGod.ai
        </p>
      </div>
    </div>

    <div className="flex mt-16 gap-12 justify-start items-center ml-[10vw] max-w-[90rem] 2xl:mx-auto 2xl:pl-[9rem]">
      <div className="flex flex-col gap-4">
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
        <div className="flex justify-start gap-4 items-center">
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
      </div>

      {permissionGranted && audioDeviceId && videoDeviceId && speakerDeviceId ? (
        startLoading ? (
          <div className="w-[23.5rem] h-48 flex justify-center items-center">
            <CustomSpinner className="text-gray-200 dark:text-gray-600 fill-blue-600" />
          </div>
        ) : (
          <motion.div
            className="flex flex-col items-center justify-center text-center w-[551px] h-auto mx-auto bg-white rounded-2xl p-8 border border-gray-100 shadow-[0px_4px_1px_0px_#00000040]"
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
              Everything looks good. Start your Assessment when ready.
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
                  background: 'linear-gradient(90deg, #2970EA 0%, #1B4AEF 100%)'
                }}
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                whileTap={{ scale: 0.98 }}
                onClick={startBtnClickFunc}
              >
                <div className="absolute left-0 top-0 h-[48px] w-6 bg-white opacity-30 rotate-6 -translate-x-12 transition-transform duration-500 group-hover:translate-x-72"></div>
                Proceed to Assessment
              </motion.button>
            </motion.div>

            <motion.p
              className="text-xs text-gray-400 font-inter max-w-[469px] leading-relaxed mt-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              Assessment will launch in full screen mode. Do not exit full screen or press ESC key during the Assessment.
            </motion.p>
          </motion.div>
        )
      ) : (
        <div className="w-[23.5rem] h-full flex-col justify-start items-center gap-8 inline-flex">
          {allowPermissionLoading ? (
            <div className="w-[23.5rem] h-48 flex justify-center items-center">
              <CustomSpinner className="text-gray-200 dark:text-gray-600 fill-blue-600" />
            </div>
          ) : (
            <>
              <div className="flex-col justify-start items-center gap-3 flex">
                <p className="w-full text-center text-gray-800 text-2xl font-bold font-inter tracking-tight">
                  Please allow microphone and camera permission.
                </p>
                <p className="w-[20.5rem] text-center text-zinc-500 text-sm font-normal font-inter leading-tight">
                  You can see the popup on the top left for the browser after clicking the button below.
                </p>
              </div>
              <motion.div
                className="relative group"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0 }}
              >
                <div className="absolute top-1 left-1 w-[280px] h-[48px] border border-blue-500 rounded-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem]"></div>
                <motion.button
                  className="relative w-[280px] h-[48px] text-white rounded-lg font-inter text-base font-medium transition-all duration-200 overflow-hidden
                  focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50 active:translate-x-0.5 active:translate-y-0.5 shadow-lg"
                  style={{
                    background: 'linear-gradient(90deg, #2970EA 0%, #1B4AEF 100%)'
                  }}
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={allowAllDefault}
                >
                  <div className="absolute left-0 top-0 h-[48px] w-6 bg-white opacity-30 rotate-6 -translate-x-12 transition-transform duration-500 group-hover:translate-x-72"></div>
                  Allow Permission
                </motion.button>
              </motion.div>
            </>
          )}
        </div>
      )}
    </div>
  </>
)


}

export default InterviewPermissions;