// src/components/Video/Video.tsx
import { useEffect, useState, useCallback, useRef } from "react";
import dynamic from "next/dynamic";
import VideoCapture from "./VideoCapture";
import VideoPlayer from "./VideoPlayer";
import { useDispatch, useSelector } from "react-redux";
import { MainState } from "@/store/store";
import { updateRecorderSlice } from "@/store/slices/recorderSlice";
import QuestionModal from "./QuestionModal";
import { cn } from "@/utils/cn";
import { useAudioAnalyzer } from "@/utils/audioanalyzer";
import { useRouteSentry } from "@/hooks/useRouteSentry";
import {
  checkResumeStatus,
  get_interview_question,
  getInterviewDetails,
  markTerminated,
  postCheatingType,
  sendAudioAPI,
  sendVideoAPI,
  submit_interview_question,
  uploadVideo,
} from "@/services/interview";
import { useToast } from "../ui/use-toast";
import { addQuestion, updateFullScreen, updatePresignedUrl } from "@/store/slices/otherSlice";
import InterviewTopBar from "../Interview/InterviewTopBar";
import { usePathname } from "next/navigation";
import { skipCodingQuestion } from "@/services/assessment";
import { useRouter } from 'next/navigation';
import { AnimatePresence } from "framer-motion";
import { closeDialog, closeGenericPopup, openDialog } from "@/store/slices/popupSlice";
import { InterviewDetailsData, InterviewDetailsSettings } from "@/services/interface";
import { useSecurityMonitoring } from "@/hooks/useSecurityMonitoring";
import FullscreenExitWarning from "../PopUp/FullscreenExitWarning";
import EmergencyExitWarning from "../PopUp/EmergencyExitWarning";

const Ide = dynamic(() => import("./Ide"), {
  loading: () => <div className="flex items-center justify-center h-64">Loading IDE...</div>,
});

const TestCompletion = dynamic(() => import("@/components/Interview/TestCompletion"), {
  loading: () => <div className="flex items-center justify-center h-64">Loading...</div>,
});

const ConfirmationDialog = dynamic(() => import("../PopUp/ConfirmationDialog"), {
  loading: () => null,
});

const FullscreenPrompt = dynamic(() => import("./FullscreenPrompt"), {
  loading: () => <div className="h-[100dvh] w-full flex items-center justify-center bg-[#F0F5FF]">Loading...</div>,
});

const ScreenSharingDetectedPrompt = dynamic(() => import("./ScreenSharingDetectedPrompt"), {
  loading: () => <div className="h-[100dvh] w-full flex items-center justify-center bg-[#F0F5FF]">Loading...</div>,
});

const ChatGPTAssistant = dynamic(() => import("../Interview/ChatGPTAssistant"), {
  loading: () => <div className="flex items-center justify-center h-32">Loading Assistant...</div>,
});

const InterviewToast = dynamic(() => import("../Toast/InterviewToast"), {
  loading: () => null,
});

const HelpResponsiblyModal = dynamic(() => import("../Interview/HelpResponsiblyModal"), {
  loading: () => null,
});

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'assistant';
}

interface NextQuestionData {
  presigned_url: string;
  question: string;
  audio_base64: string;
  coding_question: any;
  interview_ended: boolean;
  type: string;
  question_id: string;
}

interface QuestionState {
  current: {
    question_id: string;
    question: string;
    questionType: string;
    audio?: string;
    presigned_url?: string;
  } | null;
  next: NextQuestionData | null;
}

export default function Video({ token }: { token: string }) {
  const { videoStream, audioStream, mic, camera, videoDeviceId } = useSelector(
    (state: MainState) => state.recorderSlice
  );
  const { presignedUrl } = useSelector((state: MainState) => state.otherSlice);
  const dispatch = useDispatch();
  const { toast } = useToast();
  const { questions } = useSelector((state: MainState) => state.otherSlice);
  const { handleContinueExam, handleForceExit, fullscreenExitAttempted, showEmergencyExitDialog } = useSecurityMonitoring({ interviewToken: token, enable: true });

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [mediaRecorded, setMediaRecorded] = useState({ audio: 0, video: 0 });
  const [isWaiting, setIsWaiting] = useState(false);
  const [allOver, setAllOver] = useState(false);
  const [showIDE, setShowIDE] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [ideQuestions, setIdeQuestions] = useState<any>([]);
  const [codingQuestionsIndex, setCodingQuestionsIndex] = useState(0);
  const [StopRecord, setStopRecord] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(true);
  const [showFullscreenPrompt, setShowFullscreenPrompt] = useState(true);
  const [code, setCode] = useState("");
  const interviewDetails = useSelector((state: MainState) => state.otherSlice.interviewDetails)
  const [fullScreenExitCount, setFullScreenCount] = useState<number>(0);
  const { fullScreenDetails } = useSelector((state: MainState) => state.otherSlice);
  const [fullScreenType, setFullScreenType] = useState<"normal" | "warning" | "close">("normal")
  const fullScreenMode = interviewDetails?.interview_settings.full_screen_mode
  const router = useRouter();
  const currentPath = usePathname();
  const dialogState = useSelector((state: MainState) => state.popup.dialog);
  const dialogTypeRef = useRef<"skip" | "submit">("skip");
  const { captureRouteError } = useRouteSentry('/start-interview');
  const [showGptPanel, setGptPanel] = useState(false)
  const [messages, setMessages] = useState<Message[]>([]);
  const [showGptModal, setShowGptModal] = useState(false)
  const [hasSeenGptModal, setHasSeenGptModal] = useState(false)
  const screenSize = useSelector((state: MainState) => state.otherSlice.screenSize)
  const [showScreenDetectionPromt, setShowScreenDetectionPromt] = useState(false)
  const [questionsAttempted, setQuestionsAttempted] = useState(0);

  // NEW: Improved state management for questions
  const [questionState, setQuestionState] = useState<QuestionState>({
    current: null,
    next: null
  });
  const [isLoadingNextQuestion, setIsLoadingNextQuestion] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Recording refs
  const audioRecorderRef = useRef<MediaRecorder | null>(null);
  const videoRecorderRef = useRef<MediaRecorder | null>(null);
  const audioStreamRef = useRef<MediaStream | null>(null);
  const videoStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const videoChunksRef = useRef<Blob[]>([]);
  const isRecordingVideoRef = useRef<boolean>(false);
  const currentQuestionVideoRef = useRef<Blob[]>([]);
  const currentQuestionAudioRef = useRef<Blob[]>([]);

  // Track initialization
  const hasInitializedRef = useRef(false);
  const isFetchingRef = useRef(false);
  const nextQuestionDataRef = useRef<NextQuestionData | null>(null);

  // Load questions_attempted from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('questions_attempted');
    if (stored) {
      setQuestionsAttempted(parseInt(stored, 10) || 0);
    }
  }, []);


  // Cleanup function
  const cleanupMediaResources = useCallback(() => {
    if (audioRecorderRef.current && audioRecorderRef.current.state === 'recording') {
      audioRecorderRef.current.stop();
    }

    if (videoRecorderRef.current && videoRecorderRef.current.state === 'recording') {
      videoRecorderRef.current.stop();
    }

    if (audioStreamRef.current) {
      audioStreamRef.current.getTracks().forEach(track => {
        track.stop();
      });
      audioStreamRef.current = null;
    }

    if (videoStreamRef.current) {
      videoStreamRef.current.getTracks().forEach(track => {
        track.stop();
      });
      videoStreamRef.current = null;
    }

    audioChunksRef.current = [];
    videoChunksRef.current = [];
    currentQuestionAudioRef.current = [];
  }, []);

  // Stream setters
  const setVideoStream = useCallback((stream: MediaStream) => {
    if (videoStreamRef.current) {
      videoStreamRef.current.getTracks().forEach(track => track.stop());
    }

    stream.getVideoTracks().forEach(track => {
      track.onended = () => {
        // console.log("CHEAT DETECTION: Camera has been disconnected or permission has been revoked.");
      };
    });

    videoStreamRef.current = stream;
    dispatch(updateRecorderSlice({ camera: true }));
  }, [dispatch]);

  const setAudioStream = useCallback((stream: MediaStream) => {
    if (audioStreamRef.current) {
      audioStreamRef.current.getTracks().forEach(track => track.stop());
    }

    stream.getAudioTracks().forEach(track => {
      track.onended = () => {
        console.log("CHEAT DETECTION: Microphone has been disconnected or permission has been revoked.");
      };
    });
    audioStreamRef.current = stream;
  }, []);

  // Audio recorder setter to create fresh recorder for each question
  const setAudioRecorder = useCallback((recorder: MediaRecorder) => {
    if (audioRecorderRef.current) {
      if (audioRecorderRef.current.state === 'recording') {
        console.log("Stopping previous audio recorder");
        audioRecorderRef.current.stop();
      }
      audioRecorderRef.current.removeEventListener("dataavailable", addAudioBlobsToChunks);
    }

    currentQuestionAudioRef.current = [];
    audioRecorderRef.current = recorder;
  }, []);

  const setVideoRecorder = useCallback((recorder: MediaRecorder) => {
    if (videoRecorderRef.current) {
      if (videoRecorderRef.current.state === 'recording') {
        console.log("Stopping previous video recorder");
        videoRecorderRef.current.stop();
      }
      videoRecorderRef.current.removeEventListener("dataavailable", addMediaBlobsToChunks);
    }

    currentQuestionVideoRef.current = [];
    videoRecorderRef.current = recorder;
  }, []);

  // Audio blob handler for current question
  const addAudioBlobsToChunks = useCallback((event: BlobEvent) => {
    if (event.data.size > 0) {
      currentQuestionAudioRef.current.push(event.data);
    }
  }, []);

  const addBlobsToChunks = useCallback((event: BlobEvent) => {
    if (event.data.size > 0) {
      audioChunksRef.current.push(event.data);
    }
  }, []);

  const addMediaBlobsToChunks = useCallback((event: BlobEvent) => {
    if (event.data.size > 0) {
      currentQuestionVideoRef.current.push(event.data);
    }
  }, []);

const fetchNextQuestion = useCallback(async (previousQuestionId?: string): Promise<NextQuestionData | null> => {
  if (!token || allOver) {
    return null;
  }

  const MAX_RETRIES = 5;
  let retryCount = 0;

  while (retryCount <= MAX_RETRIES) {
    try {
      isFetchingRef.current = true;
      setIsLoadingNextQuestion(true);
      console.log(`Fetching next question after question_id: ${previousQuestionId || 'initial'} (attempt ${retryCount + 1}/${MAX_RETRIES + 1})`);
      
      const response = await get_interview_question(token, previousQuestionId);
      
      if (response === null) {
        throw new Error("API returned null - network or server error");
      }
      
      if (response) {
        console.log("Next question fetched successfully, question_id:", response.question_id);
        nextQuestionDataRef.current = response;
        setQuestionState(prev => ({
          ...prev,
          next: response
        }));
        isFetchingRef.current = false;
        setIsLoadingNextQuestion(false);
        return response;
      }
      
      isFetchingRef.current = false;
      setIsLoadingNextQuestion(false);
      return null;
      
    } catch (error) {
      retryCount++;
      console.error(`Failed to fetch next question (attempt ${retryCount}/${MAX_RETRIES + 1}):`, error);
      
      if (retryCount <= MAX_RETRIES) {
        const waitTime = 2000;
        console.log(`Waiting ${waitTime}ms before retry...`);
        await new Promise(resolve => setTimeout(resolve, waitTime));
      } else {
        captureRouteError(error, {
          action: "fetchNextQuestion",
          retryCount,
          maxRetries: MAX_RETRIES,
          previousQuestionId
        });
        
        toast({
          variant: "destructive",
          description: "Failed to load next question after multiple attempts. Please check your connection.",
        });
        
        isFetchingRef.current = false;
        setIsLoadingNextQuestion(false);
        return null;
      }
    }
  }

  isFetchingRef.current = false;
  setIsLoadingNextQuestion(false);
  return null;
}, [token, allOver, toast, captureRouteError]);

  // Background upload functions
  const handleAudioSubmissionBackground = useCallback(async (
    blob: Blob, 
    chunkIndex: number, 
    question_id: string,
    is_last_chunk: boolean = false,
    interview_ended: boolean = false
  ) => {
    return new Promise<void>((resolve, reject) => {
      const reader = new FileReader();

      reader.onloadend = async function () {
        const result = reader.result;
        if (typeof result === "string") {
          try {
            const base64data = result.split(",")[1];
            if (!base64data) {
              const errorMessage = "Microphone is not working properly";
              captureRouteError(errorMessage, {
                action: "handleAudioSubmissionBackground",
                errorType: "MicrophoneFailure",
                blobSize: blob.size,
                chunkIndex
              }, 'warning');

              toast({
                variant: "destructive",
                description: "Your mic is not working. Please check your mic to continue",
              });
              setTimeout(() => {
                window.location.reload();
              }, 300);
              reject(new Error("Microphone is not working properly"));
              return;
            }

            console.log(`Submitting audio chunk ${chunkIndex} for question_id: ${question_id}, is_last_chunk: ${is_last_chunk}, interview_ended: ${interview_ended}`);
            await submit_interview_question(token, base64data, chunkIndex, question_id, is_last_chunk, interview_ended);
            console.log(`Audio chunk ${chunkIndex} submitted successfully for question_id: ${question_id}`);
            resolve();

          } catch (error) {
            captureRouteError(error, {
              action: "handleAudioSubmissionBackground",
              method: "POST",
              token: token ? "present" : "missing",
              chunkIndex,
              question_id,
              is_last_chunk,
              interview_ended
            });

            console.error("Error posting audio data:", error);
            toast({
              variant: "destructive",
              description: "Some error occurred while sending your audio answer",
            });
            reject(error);
          }
        } else {
          const conversionError = new Error("FileReader result is not a string");
          captureRouteError(conversionError, {
            action: "handleAudioSubmissionBackground",
            step: "base64Conversion",
            blobSize: blob.size,
            blobType: blob.type,
            chunkIndex
          });

          console.error("FileReader result is not a string");
          toast({
            variant: "destructive",
            description: "Client side audio to base64 conversion failed",
          });
          reject(conversionError);
        }
      };

      reader.onerror = (event) => {
        const error = reader.error || new Error("FileReader error");
        captureRouteError(error, {
          action: "handleAudioSubmissionBackground",
          step: "FileReaderFailed",
          blobSize: blob.size,
          blobType: blob.type,
          chunkIndex
        });
        reject(error);
      };

      reader.readAsDataURL(blob);
    });
  }, [token, toast, captureRouteError]);

  // Convert WebM to WAV (independent chunks that are playable)
  const convertWebMToWAV = useCallback(async (webmBlob: Blob): Promise<Blob> => {
    const arrayBuffer = await webmBlob.arrayBuffer();
    const audioContext = new AudioContext();
    const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
    
    // Convert AudioBuffer to WAV
    const numberOfChannels = audioBuffer.numberOfChannels;
    const sampleRate = audioBuffer.sampleRate;
    const length = audioBuffer.length * numberOfChannels * 2; // 16-bit samples
    const buffer = new ArrayBuffer(44 + length);
    const view = new DataView(buffer);
    
    // WAV header
    const writeString = (offset: number, string: string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    
    writeString(0, 'RIFF');
    view.setUint32(4, 36 + length, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true); // PCM format
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, numberOfChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * numberOfChannels * 2, true); // byte rate
    view.setUint16(32, numberOfChannels * 2, true); // block align
    view.setUint16(34, 16, true); // bits per sample
    writeString(36, 'data');
    view.setUint32(40, length, true);
    
    // Write audio data
    const channels = [];
    for (let i = 0; i < numberOfChannels; i++) {
      channels.push(audioBuffer.getChannelData(i));
    }
    
    let offset = 44;
    for (let i = 0; i < audioBuffer.length; i++) {
      for (let channel = 0; channel < numberOfChannels; channel++) {
        const sample = Math.max(-1, Math.min(1, channels[channel][i]));
        view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7FFF, true);
        offset += 2;
      }
    }
    
    return new Blob([buffer], { type: 'audio/wav' });
  }, []);

  // Submit audio in chunks - converts to WAV first for independent playable chunks
  const submitAudioInChunks = useCallback(async (audioBlobs: Blob[], question_id: string, interview_ended: boolean = false) => {
    // MediaRecorder records with 1 second timeslice, so each blob is approximately 1 second
    // TODO: Change BLOBS_PER_CHUNK back to 60 for production (1 minute chunks)
    const BLOBS_PER_CHUNK = 30; // 5 blobs = 5 seconds (FOR TESTING - change to 60 for production)
    const totalBlobs = audioBlobs.length;
    const totalDurationSeconds = totalBlobs; // Approximately
    
    console.log(`Total audio duration: ~${totalDurationSeconds} seconds (${totalBlobs} blobs)`);
    console.log('Converting WebM to WAV for independent playable chunks...');
    
    // Create one complete WebM blob first
    const completeWebMBlob = new Blob(audioBlobs, { type: "audio/webm" });
    
    try {
      // Convert to WAV (this creates a standalone playable file)
      const wavBlob = await convertWebMToWAV(completeWebMBlob);
      console.log(`Converted to WAV: ${wavBlob.size} bytes`);
      
      // Now we need to split the WAV file into chunks
      // WAV structure: 44 bytes header + audio data
      const wavArrayBuffer = await wavBlob.arrayBuffer();
      const wavView = new DataView(wavArrayBuffer);
      
      // Read WAV header info
      const sampleRate = wavView.getUint32(24, true);
      const numChannels = wavView.getUint16(22, true);
      const bitsPerSample = wavView.getUint16(34, true);
      const bytesPerSample = (bitsPerSample / 8) * numChannels;
      
      // Calculate chunk size in bytes
      const samplesPerSecond = sampleRate;
      const bytesPerSecond = samplesPerSecond * bytesPerSample;
      const chunkDataSize = BLOBS_PER_CHUNK * bytesPerSecond;
      
      const audioData = wavArrayBuffer.slice(44); // Skip header
      const audioDataSize = audioData.byteLength;
      
      console.log(`WAV Info: ${sampleRate}Hz, ${numChannels}ch, ${bitsPerSample}bit, ${audioDataSize} bytes data`);
      
      // If audio is shorter than chunk size, submit as single chunk
      if (audioDataSize <= chunkDataSize) {
        console.log(`Audio is <= ${BLOBS_PER_CHUNK} seconds, submitting as single WAV chunk`);
        
        // Pass interview_ended to the last (and only) chunk
        await handleAudioSubmissionBackground(wavBlob, 0, question_id, true, interview_ended);
        return;
      }
      
      // Split into multiple chunks
      const numChunks = Math.ceil(audioDataSize / chunkDataSize);
      console.log(`Splitting WAV into ${numChunks} independent chunks`);
      
      for (let i = 0; i < numChunks; i++) {
        const isLastChunk = i === numChunks - 1;
        const start = i * chunkDataSize;
        const end = Math.min(start + chunkDataSize, audioDataSize);
        const chunkData = audioData.slice(start, end);
        const chunkDataLength = chunkData.byteLength;
        
        // Create a new WAV file with header for this chunk
        const chunkBuffer = new ArrayBuffer(44 + chunkDataLength);
        const chunkView = new DataView(chunkBuffer);
        
        // Copy header and update sizes
        const writeString = (offset: number, string: string) => {
          for (let j = 0; j < string.length; j++) {
            chunkView.setUint8(offset + j, string.charCodeAt(j));
          }
        };
        
        writeString(0, 'RIFF');
        chunkView.setUint32(4, 36 + chunkDataLength, true);
        writeString(8, 'WAVE');
        writeString(12, 'fmt ');
        chunkView.setUint32(16, 16, true);
        chunkView.setUint16(20, 1, true);
        chunkView.setUint16(22, numChannels, true);
        chunkView.setUint32(24, sampleRate, true);
        chunkView.setUint32(28, sampleRate * numChannels * (bitsPerSample / 8), true);
        chunkView.setUint16(32, numChannels * (bitsPerSample / 8), true);
        chunkView.setUint16(34, bitsPerSample, true);
        writeString(36, 'data');
        chunkView.setUint32(40, chunkDataLength, true);
        
        // Copy audio data
        new Uint8Array(chunkBuffer, 44).set(new Uint8Array(chunkData));
        
        const chunkBlob = new Blob([chunkBuffer], { type: 'audio/wav' });
        const chunkDuration = chunkDataLength / bytesPerSecond;
        
        console.log(`Submitting WAV chunk ${i}: ~${chunkDuration.toFixed(1)}s, isLast: ${isLastChunk}`);
        
        // Only pass interview_ended to the very last chunk
        await handleAudioSubmissionBackground(chunkBlob, i, question_id, isLastChunk, isLastChunk ? interview_ended : false);
      }
      
      console.log("All WAV chunks submitted successfully - each chunk is independently playable!");
      
    } catch (error) {
      console.error("Error converting WebM to WAV:", error);
      captureRouteError(error, {
        action: "submitAudioInChunks",
        step: "webmToWavConversion",
        question_id
      });
      
      toast({
        variant: "destructive",
        description: "Error processing audio. Please try again.",
      });
    }
  }, [handleAudioSubmissionBackground, convertWebMToWAV, captureRouteError, toast]);

  const handleVideoSubmissionBackground = useCallback(async (blob: Blob, presignedUrl: string, questionIndex: number) => {
    try {
      if (!presignedUrl) {
        captureRouteError("Missing presigned URL for background video upload", {
          action: "handleVideoSubmissionBackground",
          blobSize: blob.size,
          blobType: blob.type,
          questionIndex
        }, 'warning');
        return;
      }

      console.log(`Submitting video for question ${questionIndex} in background, size: ${blob.size} bytes`);
      await sendVideoAPI(token, blob, presignedUrl);
      console.log(`Video submitted successfully for question ${questionIndex}`);

    } catch (error) {
      captureRouteError(error, {
        action: "handleVideoSubmissionBackground",
        method: "POST",
        hasPresignedUrl: Boolean(presignedUrl),
        blobSize: blob.size,
        questionIndex
      });

      console.error(`Error submitting video for question ${questionIndex}:`, error);
      // toast({
      //   variant: "destructive",
      //   description: `Error submitting video for question ${questionIndex}`,
      // });
    }
  }, [token, toast, captureRouteError]);

const goToNextQuestion = useCallback(async () => {
  if (isSubmitting || !questionState.current) {
    console.log("Already submitting or no current question");
    return;
  }

  try {
    setIsSubmitting(true);
    setIsWaiting(true);

    const currentQuestion = questionState.current;
    console.log("Submitting answer for question_id:", currentQuestion.question_id);
    console.log("Current question index:", currentQuestionIndex);

    // Handle special case for first question
    if (questions?.length === 1) {
      const response = await checkResumeStatus(token);
      if (!response) {
        captureRouteError("Resume status check failed", {
          action: "goToNextQuestion",
          questionsLength: questions?.length
        }, 'warning');

        toast({
          variant: "destructive",
          description: "Error while checking resume status",
        });
        router.back();
        return;
      }

      if (!response?.data?.areas) {
        const recorder = audioRecorderRef.current;
        if (recorder && recorder.state === "recording") {
          recorder.stop();
          dispatch(updateRecorderSlice({ mic: false }));

          if (audioStreamRef.current) {
            audioStreamRef.current.getAudioTracks().forEach((track) => track.stop());
          }
        }

        let pollingInterval: NodeJS.Timeout;

        const checkAreas = () => {
          return new Promise<void>((resolve) => {
            pollingInterval = setInterval(async () => {
              try {
                const pollResponse = await checkResumeStatus(token);
                if (!pollResponse) {
                  captureRouteError("Poll response for resume status failed", {
                    action: "checkAreas",
                    pollingAttempt: "active"
                  }, 'warning');

                  toast({
                    variant: "destructive",
                    description: "Error while checking resume status",
                  });
                  router.back();
                }
                if (pollResponse?.data?.areas) {
                  clearInterval(pollingInterval);
                  resolve();
                }
              } catch (error) {
                captureRouteError(error, {
                  action: "checkAreas",
                  pollingInterval: "active"
                });

                console.error("Error polling for areas:", error);
                clearInterval(pollingInterval);
              }
            }, 5000);
          });
        };

        await checkAreas();
      }
    }

    // Stop recordings and create blobs for current question
    const videoBlob = new Blob(currentQuestionVideoRef.current, { type: "video/webm" });
    const currentPresignedUrl = currentQuestion.presigned_url || presignedUrl;

    if (videoRecorderRef.current && videoRecorderRef.current.state === 'recording') {
      videoRecorderRef.current.stop();
    }
    if (audioRecorderRef.current && audioRecorderRef.current.state === 'recording') {
      audioRecorderRef.current.stop();
    }

    // ===== FIXED: Check ref first, then state =====
    let nextQuestion: NextQuestionData | null = nextQuestionDataRef.current || questionState.next;
    
    if (!nextQuestion) {
      console.log("No prefetched question available yet...");
      
      // Check if a fetch is already in progress
      if (isFetchingRef.current) {
        console.log("Fetch is in progress, waiting for it to complete...");
        
        // Poll until the fetch completes
        let waitCount = 0;
        const maxWaitTime = 30000; // 30 seconds max wait
        const pollInterval = 100; // Check every 100ms
        
        while (isFetchingRef.current && waitCount < maxWaitTime) {
          await new Promise(resolve => setTimeout(resolve, pollInterval));
          waitCount += pollInterval;
        }
        
        if (waitCount >= maxWaitTime) {
          console.warn("Timeout waiting for fetch to complete");
        } else {
          console.log(`Fetch completed after ${waitCount}ms`);
        }
        
        // After the fetch completes, get the data from ref (more reliable than state)
        nextQuestion = nextQuestionDataRef.current;
        console.log("Fetch completed, nextQuestion available:", !!nextQuestion);
      }
      
      // If still no question (fetch failed or no fetch was running), fetch now
      if (!nextQuestion) {
        console.log("Still no question available, fetching immediately...");
        nextQuestion = await fetchNextQuestion(currentQuestion.question_id);
      }
    } else {
      console.log("Using prefetched question:", nextQuestion.question_id);
    }

    // Determine if interview is ending (nextQuestion indicates interview_ended)
    const interviewEnded = nextQuestion?.interview_ended || false;

    // Submit audio in chunks (1 minute each) - runs in background
    if (currentQuestionAudioRef.current.length > 0) {
      console.log(`Submitting audio in chunks for question_id: ${currentQuestion.question_id}, interview_ended: ${interviewEnded}`);
      // Don't await - let it run in background while user moves to next question
      submitAudioInChunks(currentQuestionAudioRef.current, currentQuestion.question_id, interviewEnded).catch((error) => {
        console.error("Error submitting audio chunks in background:", error);
        captureRouteError(error, {
          action: "goToNextQuestion",
          step: "backgroundAudioSubmission",
          question_id: currentQuestion.question_id
        });
      });
    }

    // Clear current recording chunks after submission
    currentQuestionAudioRef.current = [];
    currentQuestionVideoRef.current = [];

    // Submit video in background
    if (videoBlob.size > 0 && currentPresignedUrl) {
      handleVideoSubmissionBackground(videoBlob, currentPresignedUrl, currentQuestionIndex);
    }

    if (nextQuestion) {
      console.log("Moving to next question:", nextQuestion.question_id);

      // ✅ Clear the ref since we're using this question now
      nextQuestionDataRef.current = null;

      // Update presigned URL for the next question
      if (nextQuestion.presigned_url) {
        dispatch(updatePresignedUrl(nextQuestion.presigned_url));
      }

      // Handle coding question
      if (nextQuestion.type === "Coding-Question") {
        setShowIDE(true);
        setIdeQuestions(nextQuestion.coding_question?.questions || []);
        
        // Update question state
        setQuestionState({
          current: {
            question_id: nextQuestion.question_id,
            question: nextQuestion.question,
            questionType: nextQuestion.type,
            audio: nextQuestion.audio_base64,
            presigned_url: nextQuestion.presigned_url
          },
          next: null
        });
        
        setIsWaiting(false);
        setIsSubmitting(false);
        return;
      } else {
        setShowIDE(false);
      }

      // Check if interview ended
      if (nextQuestion.interview_ended && nextQuestion.type !== "Coding-Question") {
        setAllOver(true);
        setIsWaiting(false);
        setIsSubmitting(false);
        return;
      }

      // Add the question to Redux store for UI display
      dispatch(
        addQuestion({
          question: nextQuestion.question,
          questionType: nextQuestion.type,
          audio: nextQuestion.audio_base64,
          question_id: nextQuestion.question_id
        })
      );

      // Update question state - current becomes this question, next becomes null
      setQuestionState({
        current: {
          question_id: nextQuestion.question_id,
          question: nextQuestion.question,
          questionType: nextQuestion.type,
          audio: nextQuestion.audio_base64,
          presigned_url: nextQuestion.presigned_url
        },
        next: null
      });

      // Move to next question index
      setCurrentQuestionIndex(prev => prev + 1);

      // Fetch the next question in background if not ended
      if (!nextQuestion.interview_ended) {
        // Don't use setTimeout - call immediately
        (async () => {
          const newNextQuestion = await fetchNextQuestion(nextQuestion.question_id);
          // Data is already stored in ref by fetchNextQuestion
        })();
      }

      setIsWaiting(false);
      setIsSubmitting(false);
    } else {
      // No next question available and couldn't fetch one
      console.log("No more questions available");
      setAllOver(true);
      setIsWaiting(false);
      setIsSubmitting(false);
    }

  } catch (error) {
    captureRouteError(error, {
      action: "goToNextQuestion",
      currentQuestionIndex,
      questionsLength: questions?.length
    });

    setIsWaiting(false);
    setIsSubmitting(false);
    toast({
      variant: "destructive",
      description: "Error processing your answer",
    });
  }
}, [
  isSubmitting,
  questionState,
  currentQuestionIndex,
  questions,
  token,
  presignedUrl,
  dispatch,
  router,
  toast,
  captureRouteError,
  submitAudioInChunks,
  handleVideoSubmissionBackground,
  fetchNextQuestion
]);

  // NEW: Initialize component with proper question state management
  useEffect(() => {
    if (token && !hasInitializedRef.current && questions?.length > 0) {
      hasInitializedRef.current = true;
      
      // Set up the first question from previous component
      const firstQuestion = questions[0];
      console.log("Initialized with first question_id:", firstQuestion.question_id);
      
      setQuestionState({
        current: {
          question_id: firstQuestion.question_id,
          question: firstQuestion.question,
          questionType: firstQuestion.questionType,
          audio: firstQuestion.audio,
          presigned_url: presignedUrl ?? undefined
        },
        next: null
      });
      
      // Fetch the second question for prefetching, passing first question's ID
      console.log("Fetching second question for prefetching");
      (async () => {
        const nextQuestion = await fetchNextQuestion(firstQuestion.question_id);
        if (nextQuestion) {
          setQuestionState(prev => ({
            ...prev,
            next: nextQuestion
          }));
        }
      })();
    }
  }, [token, questions, presignedUrl, fetchNextQuestion]);

  // Audio analyzer
  const isSpeaking = useAudioAnalyzer(audioStreamRef.current, allOver);

  // Utility function
  function textToBase64(text: string) {
    return btoa(encodeURIComponent(text).replace(/%([0-9A-F]{2})/g, (match, p1) => {
      return String.fromCharCode(parseInt(p1, 16));
    }));
  }

  // Skip function for coding questions
  const onSkip = useCallback(async () => {
    try {
      let skipbody = {
        question_id: ideQuestions[codingQuestionsIndex]?.id,
        code: textToBase64(code)
      };
      const skipcall = await skipCodingQuestion(token, skipbody);
      setCodingQuestionsIndex((prev) => prev + 1);
      setCode("");
    } catch (error) {
      captureRouteError(error, {
        action: "onSkip",
        questionId: ideQuestions[codingQuestionsIndex]?.id,
        codingQuestionsIndex
      });

      toast({
        variant: "destructive",
        description: "Error skipping this question",
      });
    }
  }, [ideQuestions, codingQuestionsIndex, code, token, toast, captureRouteError]);

  const onSkipRequest = useCallback(() => {
    dispatch(openDialog({
      title: "Are you sure you want to skip this question?",
      description: "Skipping a question will mark it as incomplete. You can revisit it later, but this may impact your overall assessment.",
      cancelButtonText: "Cancel",
      confirmButtonText: "Skip Anyway",
      dialogVariant: "skip"
    }));
  }, [dispatch]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cleanupMediaResources();
    };
  }, [cleanupMediaResources]);

  // Audio recorder setup with proper event listener management
  useEffect(() => {
    const recorder = audioRecorderRef.current;
    if (recorder) {
      recorder.removeEventListener("dataavailable", addAudioBlobsToChunks);
      recorder.addEventListener("dataavailable", addAudioBlobsToChunks);

      try {
        if (recorder.state === 'inactive') {
          recorder.start(1000);
        }
      } catch (error) {
        captureRouteError(error, {
          action: "audioRecorderSetup",
          recorderState: recorder.state
        });
      }

      return () => {
        recorder.removeEventListener("dataavailable", addAudioBlobsToChunks);
        if (recorder.state === 'recording') {
          recorder.stop();
        }
      };
    }
  }, [audioRecorderRef.current, currentQuestionIndex]);

  // Video recorder setup
  useEffect(() => {
    const recorder = videoRecorderRef.current;
    if (!recorder) return;

    currentQuestionVideoRef.current = [];

    const handleDataAvailable = (event: BlobEvent) => {
      if (event.data.size > 0) {
        currentQuestionVideoRef.current.push(event.data);
      }
    };

    const handleStopRecording = async () => {
      // Video processing handled in goToNextQuestion
    };

    recorder.addEventListener("dataavailable", handleDataAvailable);
    recorder.addEventListener("stop", handleStopRecording);

    if (recorder.state === 'inactive') {
      try {
        recorder.start(1000);
      } catch (error) {
        console.error("Error starting video recorder:", error);
      }
    }

    return () => {
      recorder.removeEventListener("dataavailable", handleDataAvailable);
      recorder.removeEventListener("stop", handleStopRecording);
    };
  }, [videoRecorderRef.current, currentQuestionIndex]);

  // Fullscreen handling
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isCurrentlyFullscreen = document.fullscreenElement !== null;
      setIsFullscreen(isCurrentlyFullscreen);

      if (!isCurrentlyFullscreen) {
        setFullScreenCount((prev) => prev + 1);
        setShowFullscreenPrompt(true);
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    setIsFullscreen(document.fullscreenElement !== null);
    setShowFullscreenPrompt(document.fullscreenElement === null);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  // Cheating detection for fullscreen exits
  useEffect(() => {
    if (token && fullScreenExitCount == 2 && interviewDetails?.interview_settings.full_screen_mode && !allOver) {
      (async () => {
        const cheatingRes = await postCheatingType(token, "EXIT_FULLSCREEN");
      })();
    }
  }, [fullScreenExitCount, token, allOver]);

  // Initial fullscreen prompt
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!document.fullscreenElement) {
        setShowFullscreenPrompt(true);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // Fullscreen change handler
  const handleFullscreenChange = useCallback(() => {
    const isCurrentlyFullscreen = document.fullscreenElement !== null;

    if (interviewDetails?.interview_settings.DESKTOP_ENV) {
      return;
    }

    if (!isCurrentlyFullscreen) {
      const newCount = (fullScreenDetails?.count || 0) + 1;
      dispatch(updateFullScreen({ isFullScreen: false, count: newCount }))
      setShowFullscreenPrompt(true);

      if (newCount >= 2 && interviewDetails?.interview_settings.full_screen_mode && !allOver) {
        postCheatingType(token, "EXIT_FULLSCREEN");
      }
    } else {
      dispatch(updateFullScreen({ isFullScreen: true, count: fullScreenDetails?.count || 0 }))
      setShowFullscreenPrompt(false);
    }
  }, [dispatch, fullScreenDetails?.count, token, allOver, interviewDetails?.interview_settings.DESKTOP_ENV]);

  // Fullscreen type handling
  useEffect(() => {
    if (interviewDetails?.interview_settings.DESKTOP_ENV) {
      return;
    }

    (async () => {
      const count = fullScreenDetails?.count ?? 0;

      if (count < 1) {
        setFullScreenType("normal");
        return;
      }
      if (count === 1) {
        if (interviewDetails?.interview_settings?.full_screen_action == "close") setFullScreenType("warning");
      } else if (count === 2 && interviewDetails?.interview_settings.full_screen_action == "close" && !allOver) {
        setFullScreenType("close");
        const response = await markTerminated(token)
      }
    })()
  }, [fullScreenDetails?.count, interviewDetails?.interview_settings.DESKTOP_ENV]);

  // Fullscreen event listener
  useEffect(() => {
    const isInitiallyFullscreen = document.fullscreenElement !== null;

    if (isInitiallyFullscreen) {
      dispatch(updateFullScreen({ isFullScreen: false, count: fullScreenDetails?.count || 0 }))
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [handleFullscreenChange, dispatch, fullScreenDetails?.count]);

  // Request fullscreen
  const requestFullScreen = useCallback(async () => {
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
    } catch (error) {
      console.error("Error requesting fullscreen:", error);
    }
  }, []);

  function handleFullScreenClick() {
    if (fullScreenType == "warning" || fullScreenType == "normal") {
      requestFullScreen()
    } else {
      return
    }
  }

  // Pop state handler
  useEffect(() => {
    const handlePopState = function () {
      dispatch(
        updateRecorderSlice({
          allowRecording: false,
        })
      );
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [dispatch]);

  function toggleToast(value: boolean) {
    setShowToast(value);
  }

  // Dialog handlers
  const handleConfirm = useCallback(() => {
    if (dialogTypeRef.current == "skip") {
      onSkip();
    }

    if (dialogTypeRef.current == "submit") {
      setCodingQuestionsIndex((prev) => prev + 1);
      setCode("");
    }
    dispatch(closeDialog());
  }, [onSkip, dispatch]);

  const handleCancel = useCallback(() => {
    dispatch(closeDialog());
  }, [dispatch]);

  // Get current question for display
  const currentDisplayQuestion = questionState.current || (questions[currentQuestionIndex] ? {
    question_id: questions[currentQuestionIndex].question_id,
    question: questions[currentQuestionIndex].question,
    questionType: questions[currentQuestionIndex].questionType,
    audio: questions[currentQuestionIndex].audio
  } : null);


  return (
    <>
      <div className="h-[100dvh] w-full flex overflow-hidden">
        <div className={cn("h-[100dvh] flex flex-col overflow-hidden", showGptPanel && (isFullscreen || interviewDetails?.interview_settings.DESKTOP_ENV) ? "w-[calc(100%-363px)]" : "w-full")}>
          <InterviewTopBar
            toggleGpt={() => {
              if (showGptPanel) {
                setGptPanel(false);
              } else {
                // If user hasn't seen the modal yet, show it first
                if (!hasSeenGptModal) {
                  setShowGptModal(true);
                } else {
                  // User has seen the modal before, open GPT assistant directly
                  setGptPanel(true);
                }
              }
            }}
            currentPath={currentPath}
            onSkip={onSkipRequest}
            showSkip={!allOver && showIDE && (!fullScreenMode || !showFullscreenPrompt)}
            className={cn(
              currentPath === "/interview" || currentPath === "/start-assessment"
                ? "bg-white"
                : currentPath === "/assessment"
                  ? "bg-transparent"
                  : "bg-neutral-50"
            )}
            interviewDetails={interviewDetails}
          />
          <VideoCapture
            questionindex={currentQuestionIndex}
            setAudioStream={setAudioStream}
            setVideoStream={setVideoStream}
            setAudioRecorder={setAudioRecorder}
            setVideoRecorder={setVideoRecorder}
            videoRecorder={videoRecorderRef.current}
            audioRecorder={audioRecorderRef.current}
          />
          <div
            className={cn(
              "flex-1 flex flex-col items-center overflow-hidden",
              allOver ? "justify-center" : "justify-start"
            )}
          >
            <VideoPlayer
              videoDeviceId={videoDeviceId}
              token={token}
              toggleToast={toggleToast}
              setToastMessage={setToastMessage}
              isIde={showIDE}
              showGptPanel={showGptPanel && (fullScreenMode ? (isFullscreen || interviewDetails?.interview_settings.DESKTOP_ENV) : true)}
              interviewDetails={interviewDetails}
              allOver={allOver}
            />
            {allOver ? (
              <TestCompletion />
            ) : (
              <>
                {fullScreenMode ? (
                  <>
                    {showIDE ? (
                      (isFullscreen || interviewDetails?.interview_settings.DESKTOP_ENV) && (
                        <div className="w-full flex-1 overflow-hidden">
                          <Ide
                            questions={ideQuestions}
                            setAllOver={setAllOver}
                            interviewToken={token}
                            codingQuestionsIndex={codingQuestionsIndex}
                            setCodingQuestionsIndex={setCodingQuestionsIndex}
                            code={code}
                            setCode={setCode}
                            interviewDetails={interviewDetails}
                          />
                          {dialogState.config && (
                            <ConfirmationDialog
                              title={dialogState.config.title}
                              description={dialogState.config.description}
                              cancelButtonText={dialogState.config.cancelButtonText}
                              confirmButtonText={dialogState.config.confirmButtonText}
                              onCancel={handleCancel}
                              onConfirm={handleConfirm}
                              isOpen={dialogState.isOpen}
                              dialogType={dialogTypeRef}
                            />
                          )}
                        </div>
                      )
                    ) : (
                      <div style={{ display: (isFullscreen || interviewDetails?.interview_settings.DESKTOP_ENV) ? 'block' : 'none' }}>
                        {questions[currentQuestionIndex]?.question ? (
                          <QuestionModal
                            question={questions[currentQuestionIndex]?.question}
                            questionType={questions[currentQuestionIndex]?.questionType}
                            goToNextQuestion={goToNextQuestion}
                            isSpeaking={isSpeaking}
                            isWaiting={isWaiting}
                            audio={questions[currentQuestionIndex]?.audio}
                            interviewDetails={interviewDetails}
                            questionsAttempted={questionsAttempted}
                            isFullscreen={isFullscreen}
                            audioDelay={currentQuestionIndex === 0 ? 800 : 2000}
                          />
                        ) : (
                          <div>Loading question...</div>
                        )}
                      </div>
                    )}
                    {showFullscreenPrompt && !interviewDetails?.interview_settings.DESKTOP_ENV && (
                      <div className="h-[100dvh] w-full flex items-center justify-center bg-[#F0F5FF]">
                        <FullscreenPrompt
                          requestFullScreen={handleFullScreenClick}
                          onClose={() => { }}
                          type={fullScreenType}
                          isExiting={false}
                        />
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    {showIDE ? (
                      <div className="w-full flex-1 overflow-hidden">
                        <Ide
                          questions={ideQuestions}
                          setAllOver={setAllOver}
                          interviewToken={token}
                          codingQuestionsIndex={codingQuestionsIndex}
                          setCodingQuestionsIndex={setCodingQuestionsIndex}
                          code={code}
                          setCode={setCode}
                          interviewDetails={interviewDetails}
                        />
                        {dialogState.config && (
                          <ConfirmationDialog
                            title={dialogState.config.title}
                            description={dialogState.config.description}
                            cancelButtonText={dialogState.config.cancelButtonText}
                            confirmButtonText={dialogState.config.confirmButtonText}
                            onCancel={handleCancel}
                            onConfirm={handleConfirm}
                            isOpen={dialogState.isOpen}
                            dialogType={dialogTypeRef}
                          />
                        )}
                      </div>
                    ) : (
                      questions[currentQuestionIndex]?.question ? (
                        <QuestionModal
                          question={questions[currentQuestionIndex]?.question}
                          questionType={questions[currentQuestionIndex]?.questionType}
                          goToNextQuestion={goToNextQuestion}
                          isSpeaking={isSpeaking}
                          isWaiting={isWaiting}
                          audio={questions[currentQuestionIndex]?.audio}
                          interviewDetails={interviewDetails}
                          isFullscreen={isFullscreen}
                          audioDelay={currentQuestionIndex === 0 ? 800 : 2000}
                        />
                      ) : (
                        <div>Loading question...</div>
                      )
                    )}
                  </>
                )}
              </>
            )}
          </div>
        </div>
        {showGptPanel && (fullScreenMode ? (isFullscreen || interviewDetails?.interview_settings.DESKTOP_ENV) : true) && (
          <div className="w-[363px] h-[100dvh] flex-shrink-0 p-4 mr-7">
            <ChatGPTAssistant
              onClose={() => setGptPanel(false)}
              messages={messages}
              setMessages={setMessages}
              token={token}
              questions={questions[currentQuestionIndex]?.question}
            />
          </div>
        )}
        {/* <AnimatePresence>
          {showToast && <InterviewToast message={toastMessage} toggleToast={toggleToast} />}
        </AnimatePresence> */}
      </div>
      {showGptModal && (
        <HelpResponsiblyModal
          onCancel={() => { setShowGptModal(false) }}
          onOpenAssistant={() => {
            setHasSeenGptModal(true); // Mark that user has seen the modal
            setGptPanel(true);
            setShowGptModal(false);
          }}
        />
      )}
      {showScreenDetectionPromt && <ScreenSharingDetectedPrompt />}

      <FullscreenExitWarning
        isOpen={fullscreenExitAttempted}
        onClose={() => { dispatch(closeGenericPopup("fullscreenExitWarning")) }}
        onContinue={() => { dispatch(closeGenericPopup("fullscreenExitWarning")) }}
      />
      <EmergencyExitWarning
        isOpen={showEmergencyExitDialog}
        onClose={() => { dispatch(closeGenericPopup("emergencyExitWarning")) }}
        onContinue={handleContinueExam}
        onForceExit={handleForceExit}
      />
    </>
  );
}