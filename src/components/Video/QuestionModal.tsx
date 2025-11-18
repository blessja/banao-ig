import { FC, useEffect, useState, useRef, useMemo, useCallback, useLayoutEffect } from "react";
import Button from "../Button/Button";
import { useSelector } from "react-redux";
import { MainState } from "@/store/store";
import {
  ExclamationCircleIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/outline";
import Ide from "./Ide";
import { CustomSpinner } from "@/svg";
import TypingQuestion from "./TypingQuestion";
import { motion, AnimatePresence } from "framer-motion";
import { InterviewDetailsData } from "@/services/interface";

interface QuestionModalProps {
  question: string;
  questionType: string;
  goToNextQuestion: () => void;
  isSpeaking?: boolean;
  isWaiting: boolean;
  audio?: string;
  interviewDetails: InterviewDetailsData | null;
  questionsAttempted?: number;
  isFullscreen?: boolean;
  audioDelay?: number; 
}

const QuestionModal: FC<QuestionModalProps> = ({
  question,
  questionType,
  goToNextQuestion,
  isWaiting,
  isSpeaking,
  audio,
  interviewDetails,
  questionsAttempted = 0,
  isFullscreen = true,
  audioDelay = 800, 
}) => {
  const { speakerDeviceId, allowQuestionAudio } = useSelector(
    (state: MainState) => state.recorderSlice
  );
  const questionsLength = useSelector((state: MainState) => state.otherSlice.questions.length);
  const totalQuestions = useSelector((state: MainState) => state.otherSlice.totalQuestion);
  
  const [recording, setRecording] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(question);
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [isPaused, setIsPaused] = useState(!isFullscreen);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [audioCurrentTime, setAudioCurrentTime] = useState(0);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const mediaElementRef = useRef<HTMLAudioElement | null>(null);
  const animationFrameRef = useRef<number>();
  const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const audioPlaybackStartedRef = useRef(false);
  const wasAudioPlayingRef = useRef(false);
  const wasSpeechPlayingRef = useRef(false); 
  const audioPauseTimeRef = useRef<number>(0); 
  const audioCompletedRef = useRef(false);  

  const totalQuestionCount = useMemo(() => {
    if (!interviewDetails) return 0;
    return Number(interviewDetails.question_count) + Number(interviewDetails.coding_question_count) + 1 +  Number(interviewDetails.custom_question_count) ;
  }, [interviewDetails]);

  const questionKey = useMemo(() => `${question}-${audio || 'speech'}`, [question, audio]);
  const shouldPlayAudio = useMemo(() => {
    return true;
  }, [questionKey]);

  const playBase64Audio = useCallback((base64Audio: string) => {
    if (mediaElementRef.current) {
      mediaElementRef.current.pause();
      mediaElementRef.current.src = "";
      mediaElementRef.current = null;
    }

    const audioData = `data:audio/mp3;base64,${base64Audio}`;
    
    mediaElementRef.current = new Audio();
    mediaElementRef.current.src = audioData;

    const handlePlay = () => setIsAudioPlaying(true);
    const handlePause = () => setIsAudioPlaying(false);
    const handleEnded = () => {
      setIsAudioPlaying(false);
      audioCompletedRef.current = true; 
    };
    const handleTimeUpdate = () => {
      if (mediaElementRef.current) {
        setAudioCurrentTime(mediaElementRef.current.currentTime);
      }
    };

    mediaElementRef.current.addEventListener('play', handlePlay);
    mediaElementRef.current.addEventListener('pause', handlePause);
    mediaElementRef.current.addEventListener('ended', handleEnded);
    mediaElementRef.current.addEventListener('timeupdate', handleTimeUpdate);

    // Set initial volume based on mute state
    mediaElementRef.current.volume = 1;

    const deviceId = typeof speakerDeviceId === "string" ? speakerDeviceId : null;

    if (deviceId) {
      mediaElementRef.current
        .setSinkId(deviceId)
        .then(() => {
          audioPlaybackStartedRef.current = true;
          return mediaElementRef.current?.play();
        })
        .catch((err) => {
          console.error("Error setting device, using default audio output:", err);
          // Fallback to default device if setSinkId fails
          audioPlaybackStartedRef.current = true;
          if (mediaElementRef.current) {
            mediaElementRef.current.play().catch(console.error);
          }
        });
    } else {
      audioPlaybackStartedRef.current = true;
      mediaElementRef.current.play().catch(console.error);
    }
  }, [speakerDeviceId, allowQuestionAudio]);

  const handleTypingComplete = useCallback((isComplete: boolean) => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    
    animationFrameRef.current = requestAnimationFrame(() => {
      setIsTypingComplete(isComplete);
    });
  }, []);

  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (mediaElementRef.current) {
        mediaElementRef.current.pause();
        mediaElementRef.current.src = "";
      }
      if (audioContextRef.current) {
        audioContextRef.current.close().catch(console.error);
      }
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Main audio playback effect - only plays when allowQuestionAudio is true
  useEffect(() => {
    if (!audio && !question) return;
    if (!shouldPlayAudio) return; 
    if (!allowQuestionAudio) {
      // Audio is disabled, don't start playback
      return;
    }
    if (audioCompletedRef.current) return; 
    if (audioPlaybackStartedRef.current) return; 
    if (question !== currentQuestion) return; 

    if (mediaElementRef.current) {
      mediaElementRef.current.pause();
      mediaElementRef.current.src = "";
    }
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
    }

    wasAudioPlayingRef.current = false;
    wasSpeechPlayingRef.current = false;
    audioPauseTimeRef.current = 0;

    const timeoutId = setTimeout(() => {
      if (audio) {
        playBase64Audio(audio);
      } else if (question) {
        const synth = window.speechSynthesis;
        const utterance = new SpeechSynthesisUtterance(question);
        speechUtteranceRef.current = utterance; 
        const voices = synth.getVoices();

        if (voices.length > 0) {
          utterance.voice = voices[0];
        }

        utterance.onstart = () => setIsAudioPlaying(true);
        utterance.onend = () => {
          setIsAudioPlaying(false);
          audioCompletedRef.current = true; 
        };
        utterance.onerror = () => setIsAudioPlaying(false);

        audioPlaybackStartedRef.current = true;

        const deviceId = typeof speakerDeviceId === "string" ? speakerDeviceId : null;

        if (deviceId && audioContextRef.current) {
          const destination = audioContextRef.current.createMediaStreamDestination();
          const stream = destination.stream;

          if (!mediaElementRef.current) {
            mediaElementRef.current = new Audio();
          }

          mediaElementRef.current.srcObject = stream;
          mediaElementRef.current
            .setSinkId(deviceId)
            .then(() => {
              const source = audioContextRef.current!.createMediaStreamSource(stream);
              source.connect(audioContextRef.current!.destination);
              synth.speak(utterance);
            })
            .catch((error) => {
              console.error("Error setting audio output device:", error);
            });
        } else {
          synth.speak(utterance);
        }
      }
    }, audioDelay); 

    return () => {
      clearTimeout(timeoutId);
      
      if (mediaElementRef.current) {
        const element = mediaElementRef.current;
        element.removeEventListener('play', () => setIsAudioPlaying(true));
        element.removeEventListener('pause', () => setIsAudioPlaying(false));
        element.removeEventListener('ended', () => setIsAudioPlaying(false));
        element.removeEventListener('timeupdate', () => {
          if (mediaElementRef.current) {
            setAudioCurrentTime(mediaElementRef.current.currentTime);
          }
        });
      }
    };
  }, [audio, allowQuestionAudio, question, currentQuestion, playBase64Audio, speakerDeviceId, shouldPlayAudio, questionKey]);

  useEffect(() => {
    const handleFullscreenChangeImmediate = () => {
      const isCurrentlyFullscreen = document.fullscreenElement !== null;
      
      if (!isCurrentlyFullscreen) {
        if (mediaElementRef.current && !mediaElementRef.current.paused) {
          audioPauseTimeRef.current = mediaElementRef.current.currentTime;
          mediaElementRef.current.pause();
          wasAudioPlayingRef.current = true;
        }
        
        if (window.speechSynthesis.speaking) {
          window.speechSynthesis.pause();
          wasSpeechPlayingRef.current = true; 
        }
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChangeImmediate);
    
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChangeImmediate);
    };
  }, []);

  useLayoutEffect(() => {
    setIsPaused(!isFullscreen);

    if (!isFullscreen) {
      if (mediaElementRef.current) {
        if (!mediaElementRef.current.paused) {
          audioPauseTimeRef.current = mediaElementRef.current.currentTime;
          wasAudioPlayingRef.current = true;
        }
        mediaElementRef.current.pause();
      }
      
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
        wasSpeechPlayingRef.current = true;
      }
      
    } else if (isFullscreen) {
      // Only resume if audio is enabled
      if (allowQuestionAudio) {
        if (mediaElementRef.current && 
            mediaElementRef.current.paused && 
            mediaElementRef.current.src &&
            wasAudioPlayingRef.current) {
          mediaElementRef.current.play()
            .then(() => {
              wasAudioPlayingRef.current = false; 
              audioPauseTimeRef.current = 0; 
            })
            .catch(err => {
              console.error("Error resuming audio:", err);
            });
        }
        
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
          wasSpeechPlayingRef.current = false;
        } else if (speechUtteranceRef.current && !window.speechSynthesis.speaking && wasSpeechPlayingRef.current) {
          window.speechSynthesis.speak(speechUtteranceRef.current);
          wasSpeechPlayingRef.current = false;
        }
      }
    }
  }, [isFullscreen, allowQuestionAudio]);

  useEffect(() => {
    if (isSpeaking === true) {
      setRecording(true);
    }
  }, [isSpeaking]);

  useEffect(() => {
    if (question !== currentQuestion) {
      setCurrentQuestion(question);
      setIsTypingComplete(false);
      
      if (mediaElementRef.current) {
        mediaElementRef.current.pause();
        mediaElementRef.current.src = "";
      }
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
      
      audioCompletedRef.current = false;
      audioPlaybackStartedRef.current = false;
      wasAudioPlayingRef.current = false;
      wasSpeechPlayingRef.current = false;
      audioPauseTimeRef.current = 0;
      setIsAudioPlaying(false);
      setAudioCurrentTime(0);
    }
  }, [question, currentQuestion]);

  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (mediaElementRef.current) {
        const audioElement = mediaElementRef.current;
        audioElement.removeEventListener('play', () => setIsAudioPlaying(true));
        audioElement.removeEventListener('pause', () => setIsAudioPlaying(false));
        audioElement.removeEventListener('ended', () => setIsAudioPlaying(false));
        audioElement.removeEventListener('timeupdate', () => {
          if (mediaElementRef.current) {
            setAudioCurrentTime(mediaElementRef.current.currentTime);
          }
        });
        
        audioElement.pause();
        audioElement.src = "";
      }
      if (speechUtteranceRef.current) {
        window.speechSynthesis.cancel();
        speechUtteranceRef.current = null;
      }
      audioPlaybackStartedRef.current = false;
      setIsAudioPlaying(false);
    };
  }, []);

  const motionVariants = useMemo(() => ({
    initial: { 
      x: "100%", 
      opacity: 0,
      transition: { duration: 0.5, ease: "easeInOut" }
    },
    animate: { 
      x: 0, 
      opacity: 1,
      transition: { duration: 0.5, ease: "easeInOut" }
    },
    exit: { 
      x: "-100%", 
      opacity: 0,
      transition: { duration: 0.5, ease: "easeInOut" }
    }
  }), []);

  function getRandomREMNumber() {
    const min = 0.625;
    const max = 1.25;
    return Math.random() * (max - min) + min;
  }

  // Handle real-time audio toggle
  useEffect(() => {
    if (!allowQuestionAudio) {
      // Stop audio immediately when toggled off
      if (mediaElementRef.current && !mediaElementRef.current.paused) {
        mediaElementRef.current.pause();
      }
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
      setIsAudioPlaying(false);
    }
    // Note: We don't resume audio when toggled on - only new questions will play
  }, [allowQuestionAudio]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentQuestion}
        variants={motionVariants}
         initial={shouldPlayAudio ? "initial" : "animate"}
        animate="animate"
        exit="exit"
      >
          <div className="flex flex-col gap-4 p-4 rounded-2xl bg-white min-h-32 w-[58.888vw] max-w-[53rem] mt-[20vh]">
            <div className="flex gap-2">
              <div className="w-fit h-fit px-2 py-1 bg-gradient-to-r from-[#9068C11A] to-[#1BA1E31A] rounded-2xl justify-start items-center gap-1 inline-flex text-blue-600">
                <ExclamationCircleIcon className="w-4 h-4" />
                <p className="text-xs font-medium font-inter leading-[0.875rem]">
                  Interview question
                </p>
              </div>
              {interviewDetails && (
                <div className="w-fit h-fit px-2 py-1 bg-gradient-to-r from-[#9068C11A] to-[#1BA1E31A] rounded-2xl justify-start items-center gap-1 inline-flex text-blue-600">
                  <p className="text-xs font-medium font-inter leading-[0.875rem]">
                    {questionsLength + questionsAttempted} / {totalQuestionCount}
                  </p>
                </div>
              )}
            </div>

            <p className="text-black select-none heading-4">
              <TypingQuestion
                audio={audio}
                question={currentQuestion}
                onComplete={handleTypingComplete}
                shouldAnimate={shouldPlayAudio}
                isPaused={isPaused}
                startDelay={800}
                audioCurrentTime={audioCurrentTime} 
              />
            </p>
            
            {isTypingComplete && (
              <>
                <div
                  className={`w-full h-14 bg-neutral-50 rounded-lg px12-md font-normal flex justify-start items-center gap-4 px-3 py-4 text-blue-600 transition-transform duration-500 transform translate-y-[-100%]`}
                  style={{ animation: "slideIn 0.5s forwards" }}
                >
                  <div className="size-6 py-0.5 relative">
                    <div
                      style={{
                        height: isSpeaking
                          ? `${getRandomREMNumber()}rem`
                          : "0.125rem",
                      }}
                      className="w-[0.1875rem] rounded-full bg-blue-600 transition-all duration-300 absolute left-1.5 bottom-0.5"
                    />
                    <div
                      style={{
                        height: isSpeaking
                          ? `${getRandomREMNumber()}rem`
                          : "0.125rem",
                      }}
                      className="w-[0.1875rem] rounded-full bg-blue-600 transition-all duration-300 absolute left-3 bottom-0.5"
                    />
                    <div
                      style={{
                        height: isSpeaking
                          ? `${getRandomREMNumber()}rem`
                          : "0.125rem",
                      }}
                      className="w-[0.1875rem] rounded-full bg-blue-600 transition-all duration-300 absolute left-[1.125rem] bottom-0.5"
                    />
                  </div>
                  <p>Listening...</p>
                </div>

                <Button
                  onClick={goToNextQuestion}
                  variant="secondary"
                  Icon={!isWaiting ? PaperAirplaneIcon : undefined}
                  disabled={isWaiting}
                  IconClass="w-4 h-4"
                  className="text-white self-end"
                  style={{ animation: "slideInButton 0.5s forwards" }}
                >
                  <p className="px12-md font-normal">
                    {isWaiting ? (
                      <div className="h-[18px] w-[75px] flex justify-center items-center">
                        <CustomSpinner />
                      </div>
                    ) : (
                      "Submit"
                    )}
                  </p>
                </Button>
                
                <style jsx>{`
                  @keyframes slideIn {
                    0% {
                      transform: translateY(-30%);
                    }
                    100% {
                      transform: translateY(0);
                    }
                  }
                  @keyframes slideInButton {
                    0% {
                      transform: translateY(30px);
                      opacity: 0;
                    }
                    100% {
                      transform: translateY(0);
                      opacity: 1;
                    }
                  }
                `}</style>
              </>
            )}
          </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default QuestionModal;