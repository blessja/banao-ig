
// VideoCapture.tsx - Fixed version
import { updateRecorderSlice } from "@/store/slices/recorderSlice";
import { MainState } from "@/store/store";
import { FC, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

interface VideoCaptureProps {
  setVideoStream: (stream: MediaStream) => void;
  setAudioStream: (stream: MediaStream) => void;
  setVideoRecorder: (recorder: MediaRecorder) => void;
  setAudioRecorder: (recorder: MediaRecorder) => void;
  videoRecorder: MediaRecorder | null;
  audioRecorder: MediaRecorder | null;
  questionindex: any;
}

const VideoCapture: FC<VideoCaptureProps> = ({
  setVideoStream,
  setAudioStream,
  setVideoRecorder,
  setAudioRecorder,
  videoRecorder,
  audioRecorder,
  questionindex,
}) => {
  const dispatch = useDispatch();
  const { audioDeviceId, videoDeviceId } = useSelector(
    (state: MainState) => state.recorderSlice
  );

  // Keep refs for current streams and prevent multiple setups
  const currentVideoStreamRef = useRef<MediaStream | null>(null);
  const currentAudioStreamRef = useRef<MediaStream | null>(null);
  const isSettingUpRef = useRef<boolean>(false);
  const currentQuestionRef = useRef<number>(-1);

  const cleanupVideoResources = () => {
    // console.log("Cleaning up video resources for question:", questionindex);
    
    // Stop the current recorder if it's recording
    if (videoRecorder && videoRecorder.state === 'recording') {
      // console.log("Stopping current video recorder");
      videoRecorder.stop();
    }

    // Stop video stream tracks
    if (currentVideoStreamRef.current) {
      currentVideoStreamRef.current.getTracks().forEach(track => {
        track.stop();
      });
      currentVideoStreamRef.current = null;
    }
  };

  const cleanupAudioResources = () => {
    if (currentAudioStreamRef.current) {
      currentAudioStreamRef.current.getTracks().forEach(track => {
        track.stop();
      });
      currentAudioStreamRef.current = null;
    }
  };

  const setupVideoRecording = async () => {
    if (isSettingUpRef.current || !videoDeviceId) return;
    isSettingUpRef.current = true;

    try {
      // console.log("Setting up video recording for question:", questionindex);
      
      // Clean up previous resources FIRST
      cleanupVideoResources();

      // Add a small delay to ensure cleanup is complete
      await new Promise(resolve => setTimeout(resolve, 100));

      const videoConstraints = {
        video: {
          width: 672,
          height: 480,
          deviceId: videoDeviceId as ConstrainDOMString,
        },
        audio: true, // Include audio in video stream
      };

      const stream = await navigator.mediaDevices.getUserMedia(videoConstraints);
      currentVideoStreamRef.current = stream;
      setVideoStream(stream);

      // Create new MediaRecorder with fresh stream
      const mediaRecorder = new MediaRecorder(stream, { 
        mimeType: "video/webm; codecs=vp9" 
      });
      
      // console.log("Created new video recorder for question:", questionindex);
      setVideoRecorder(mediaRecorder);

      dispatch(updateRecorderSlice({ camera: true }));
      // console.log("Video recording setup complete for question:", questionindex);

    } catch (error) {
      console.error("Error setting up video recording:", error);
    } finally {
      isSettingUpRef.current = false;
    }
  };

  const setupAudioRecording = async () => {
    if (!audioDeviceId) return;

    try {
      // console.log("Setting up audio recording for question:", questionindex);
      
      // Clean up previous resources
      cleanupAudioResources();

      const audioConstraints = {
        audio: { deviceId: audioDeviceId as ConstrainDOMString },
        video: false,
      };

      const stream = await navigator.mediaDevices.getUserMedia(audioConstraints);
      currentAudioStreamRef.current = stream;
      setAudioStream(stream);

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: "audio/webm",
        audioBitsPerSecond: 128000,
      });
      setAudioRecorder(mediaRecorder);

      dispatch(updateRecorderSlice({ mic: true }));
      // console.log("Audio recording setup complete for question:", questionindex);

    } catch (error) {
      console.error("Error setting up audio recording:", error);
    }
  };

  // Setup recording when question changes or devices are available
  useEffect(() => {
    if (currentQuestionRef.current !== questionindex) {
      // console.log("Question changed from", currentQuestionRef.current, "to", questionindex);
      currentQuestionRef.current = questionindex;
      
      if (audioDeviceId && videoDeviceId) {
        // Delay to ensure proper cleanup and setup
        setTimeout(() => {
          setupAudioRecording();
          setupVideoRecording();
        }, 300); // Increased delay
      }
    }
  }, [questionindex, audioDeviceId, videoDeviceId]);

  // Setup event listeners for cleanup
  useEffect(() => {
    const handleStopBoth = () => {
      // console.log("Stopping both recordings for question:", questionindex);
      cleanupVideoResources();
      cleanupAudioResources();
      dispatch(updateRecorderSlice({ camera: false, mic: false }));
    };

    window.addEventListener("stopboth", handleStopBoth);

    return () => {
      window.removeEventListener("stopboth", handleStopBoth);
      cleanupVideoResources();
      cleanupAudioResources();
    };
  }, [questionindex, dispatch]);

  return null;
};

export default VideoCapture;