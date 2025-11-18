import { useEffect, useRef, useState } from "react";

export const useAudioAnalyzer = (
  stream: MediaStream | null,
  stopAnalyzation?: boolean
) => {
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isWaiting, setIsWaiting] = useState(true);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  const animationIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!stream || stopAnalyzation) return;

    setIsWaiting(true);

    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const audioContext = audioContextRef.current;

    if (!analyserRef.current) {
      analyserRef.current = audioContext.createAnalyser();
      analyserRef.current.fftSize = 1024;
    }
    const analyser = analyserRef.current;

    const source = audioContext.createMediaStreamSource(stream);
    source.connect(analyser);

    if (!dataArrayRef.current) {
      dataArrayRef.current = new Uint8Array(analyser.fftSize);
    }
    const dataArray = dataArrayRef.current;

    const detectSpeaking = () => {
      analyser.getByteTimeDomainData(dataArray);

      let sumSquares = 0;
      for (let i = 0; i < dataArray.length; i++) {
        const normalizedSample = dataArray[i] / 128 - 1;
        sumSquares += normalizedSample * normalizedSample;
      }
      const rms = Math.sqrt(sumSquares / dataArray.length);
      const threshold = 0.05;

      setIsSpeaking(rms > threshold);
    };

    const animate = () => {
      detectSpeaking();
      animationIdRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
        animationIdRef.current = null;
      }

      if (analyserRef.current) {
        source.disconnect();
      }

      setIsWaiting(false);
    };
  }, [stream, stopAnalyzation]);

  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
    };
  }, []);

  return isSpeaking;
};
