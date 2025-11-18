import { FC, useEffect, useState, useRef, useCallback } from "react";

interface TypingQuestionProps {
  question: string;
  onComplete: (isComplete: boolean) => void;
  audio?: string; 
  shouldAnimate?: boolean;
  isPaused?: boolean;
  startDelay?: number; 
  audioCurrentTime?: number; 
}

const TypingQuestion: FC<TypingQuestionProps> = ({
  question,
  onComplete,
  audio,
  shouldAnimate = true,
  isPaused = false,
  startDelay = 0, 
  audioCurrentTime = 0, 
}) => {
  const [q, setQ] = useState<string>("");
  const intervalRef = useRef<NodeJS.Timeout>();
  const animationFrameRef = useRef<number>();
  const currentIndexRef = useRef(0);
  const accumulatedTextRef = useRef("");
  const typingIntervalRef = useRef<number>(70); 
  const isTypingActiveRef = useRef(false);
  const hasCompletedRef = useRef(false); 
  const hasStartedRef = useRef(false); 
  const currentQuestionRef = useRef(question);
  const lastSyncTimeRef = useRef(0);
  const audioElementRef = useRef<HTMLAudioElement | null>(null);
  const wasAudioPlayingRef = useRef(false);
  
  const SYNC_TOLERANCE_CHARACTERS = 3; 
  const SYNC_DELAY_MS = 500; 

  const createAndPlayAudio = useCallback((base64Audio: string): Promise<HTMLAudioElement> => {
    return new Promise((resolve, reject) => {
      const tryFormat = (mimeType: string): Promise<HTMLAudioElement> => {
        return new Promise((resolveFormat, rejectFormat) => {
          const audioElement = new Audio();
          audioElement.src = `data:${mimeType};base64,${base64Audio}`;

          const cleanup = () => {
            audioElement.removeEventListener("loadedmetadata", onLoadedMetadata);
            audioElement.removeEventListener("error", onError);
          };

          const onLoadedMetadata = () => {
            cleanup();
            audioElement.play().then(() => {
              resolveFormat(audioElement);
            }).catch((playError) => {
              console.error("Error playing audio:", playError);
              rejectFormat("Error playing audio");
            });
          };

          const onError = () => {
            cleanup();
            rejectFormat("Error loading audio format");
          };

          audioElement.addEventListener("loadedmetadata", onLoadedMetadata);
          audioElement.addEventListener("error", onError);
        });
      };

      // Try wav first, then mp3, then fallback to system audio
      tryFormat("audio/wav")
        .then(resolve)
        .catch(() => {
          tryFormat("audio/mp3")
            .then(resolve)
            .catch(() => {
              console.warn("Both wav and mp3 formats failed, falling back to system audio");
              reject("Both formats failed");
            });
        });
    });
  }, []);

  const getBase64AudioDuration = useCallback((base64Audio: string): Promise<number> => {
    return new Promise((resolve, reject) => {
      const tryFormat = (mimeType: string) => {
        return new Promise<number>((resolveFormat, rejectFormat) => {
          const audioElement = new Audio();
          audioElement.src = `data:${mimeType};base64,${base64Audio}`;

          const cleanup = () => {
            audioElement.removeEventListener("loadedmetadata", onLoadedMetadata);
            audioElement.removeEventListener("error", onError);
          };

          const onLoadedMetadata = () => {
            cleanup();
            resolveFormat(audioElement.duration);
          };

          const onError = () => {
            cleanup();
            rejectFormat("Error loading audio format");
          };

          audioElement.addEventListener("loadedmetadata", onLoadedMetadata);
          audioElement.addEventListener("error", onError);
        });
      };

      // Try wav first, then mp3, then fallback to system audio
      tryFormat("audio/wav")
        .then(resolve)
        .catch(() => {
          tryFormat("audio/mp3")
            .then(resolve)
            .catch(() => {
              console.warn("Both wav and mp3 formats failed, falling back to system audio");
              resolve(5); // Default 5 seconds for system audio fallback
            });
        });
    });
  }, []);

  const updateText = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    animationFrameRef.current = requestAnimationFrame(() => {
      setQ(accumulatedTextRef.current);
    });
  }, []);

  const startTyping = useCallback((interval: number) => {
    if (hasCompletedRef.current) {
      return;
    }

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    typingIntervalRef.current = interval; 
    isTypingActiveRef.current = true;

    intervalRef.current = setInterval(() => {
      if (currentIndexRef.current >= question?.length) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
        isTypingActiveRef.current = false;
        hasCompletedRef.current = true; 
        onComplete(true);
        return;
      }

      accumulatedTextRef.current += question[currentIndexRef.current];
      updateText();
      currentIndexRef.current++;
    }, interval);
  }, [question, onComplete, updateText]);

  useEffect(() => {
    if (isPaused) {
      // Pause typing animation
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = undefined;
      }
      
      // Pause audio if it's playing
      if (audioElementRef.current && !audioElementRef.current.paused) {
        audioElementRef.current.pause();
        wasAudioPlayingRef.current = true;
      }
    } else if (!isPaused && isTypingActiveRef?.current && currentIndexRef?.current > 0 && currentIndexRef?.current < question?.length) {
      // Resume typing animation
      const resumeInterval = typingIntervalRef.current || 70;
      startTyping(resumeInterval);
      
      // Resume audio if it was playing before pause
      if (audioElementRef.current && audioElementRef.current.paused && wasAudioPlayingRef.current) {
        audioElementRef.current.play().catch((error) => {
          console.error("Error resuming audio:", error);
        });
        wasAudioPlayingRef.current = false;
      }
    }
  }, [isPaused, question?.length, startTyping]);

  useEffect(() => {
    if (audio && audioCurrentTime > 0 && !isPaused && !hasCompletedRef.current && hasStartedRef.current) {
      getBase64AudioDuration(audio)
        .then((duration) => {
          if (duration > 0) {
            const progressRatio = audioCurrentTime / duration;
            const targetIndex = Math.floor(progressRatio * question?.length);
            const currentIndex = currentIndexRef.current;
            const difference = Math.abs(targetIndex - currentIndex);
            
            if (difference > SYNC_TOLERANCE_CHARACTERS && 
                targetIndex > currentIndex &&
                targetIndex < question?.length && 
                !hasCompletedRef.current &&
                Date.now() - lastSyncTimeRef.current > SYNC_DELAY_MS) {
              
              lastSyncTimeRef.current = Date.now();
              
              if (!isTypingActiveRef.current) {
                const remainingChars = question?.length - currentIndex;
                const remainingTime = (duration - audioCurrentTime) * 1000;
                const catchUpInterval = Math.max(remainingTime / remainingChars, 20);
                startTyping(catchUpInterval);
              }
            }
          }
        })
        .catch((error) => {
          console.error("Error syncing with audio position:", error);
        });
    }
  }, [audioCurrentTime, audio, isPaused, question, startTyping, getBase64AudioDuration, updateText]);

  useEffect(() => {
    if (!shouldAnimate) {
      setQ(question);
      onComplete(true);
      isTypingActiveRef.current = false;
      hasCompletedRef.current = true;
      return;
    }

    if (question !== currentQuestionRef.current) {
      currentQuestionRef.current = question;
      hasCompletedRef.current = false;
      hasStartedRef.current = false;
      lastSyncTimeRef.current = 0; 
    }

    if (hasCompletedRef.current) {
      setQ(question);
      onComplete(true);
      return;
    }

    if (hasStartedRef.current) {
      return;
    }

    currentIndexRef.current = 0;
    accumulatedTextRef.current = "";
    setQ("");
    onComplete(false);
    isTypingActiveRef.current = false;
    hasStartedRef.current = true;
    
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = undefined;
    }

    const syncTimeout = setTimeout(() => {
      if (audio) {
        // Calculate typing speed based on audio duration first
        getBase64AudioDuration(audio)
          .then((audioDuration) => {
            const typingInterval = Math.max(
              (audioDuration * 1000) / question?.length,
              10
            );
            
            // Always start typing animation regardless of audio playback
            startTyping(typingInterval);
          })
          .catch((error) => {
            console.error("Error getting audio duration:", error);
            // Fallback to default typing speed if audio duration can't be determined
            const defaultTypingInterval = 70;
            startTyping(defaultTypingInterval);
          });
      } else {
        // No audio - use default typing speed
        const defaultTypingInterval = 70;
        startTyping(defaultTypingInterval);
      }
    }, startDelay);

    return () => {
      clearTimeout(syncTimeout);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (audioElementRef.current) {
        audioElementRef.current.pause();
        audioElementRef.current = null;
      }
      wasAudioPlayingRef.current = false;
      isTypingActiveRef.current = false;
    };
  }, [audio, question, startTyping, getBase64AudioDuration, onComplete, shouldAnimate, startDelay]);

  return <>{q}</>;
};

export default TypingQuestion;