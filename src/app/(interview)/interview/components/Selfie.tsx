import React, {
  useState,
  useRef,
  useEffect,
  Dispatch,
  SetStateAction,
} from "react";
import { CreditCard, FileText, Send } from "lucide-react";
import placeholder_selfie from "@/assets/interview/images/placeholder_selfie.svg";
import Button from "@/components/Button/Button"; // Assuming this custom button component exists
import Image from "next/image";
import { faceVerification } from "@/services/interview";
import { useToast } from "@/components/ui/use-toast";

// Selfie Component
const Selfie = ({
  onComplete,
  setStage,
  name,
  uniqueId,
}: {
  onComplete: () => void;
  setStage: Dispatch<
    SetStateAction<"start" | "identity" | "selfie" | "loading">
  >;
  name: string;
  uniqueId: string;
}) => {
  const [hasPermission, setHasPermission] = useState(false);
  const [isWaiting, setIsWaiting] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState<'success' | 'error' | null>(null);
  const [verificationError, setVerificationError] = useState<string>("");
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  // Request camera permission when component mounts
  useEffect(() => {
    requestCameraPermission();
    // Cleanup function to stop camera when component unmounts
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  // Effect to set video source when stream changes
  useEffect(() => {
    if (stream && videoRef.current && !capturedImage) {
      videoRef.current.srcObject = stream;
      
      // Add event listeners to handle video loading
      const video = videoRef.current;
      
      const handleLoadedData = () => {
        console.log("Video loaded and ready to play");
      };
      
      const handleCanPlay = () => {
        console.log("Video can start playing");
        video.play().catch(console.error);
      };
      
      const handleLoadedMetadata = () => {
        console.log("Video metadata loaded");
      };

      video.addEventListener('loadeddata', handleLoadedData);
      video.addEventListener('canplay', handleCanPlay);
      video.addEventListener('loadedmetadata', handleLoadedMetadata);
      
      return () => {
        video.removeEventListener('loadeddata', handleLoadedData);
        video.removeEventListener('canplay', handleCanPlay);
        video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      };
    }
  }, [stream, capturedImage]);

  const requestCameraPermission = async () => {
    try {
      setIsWaiting(true);
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: "user", // Use front camera
        },
      });

      setStream(mediaStream);
      setHasPermission(true);

      // Display video stream
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current
            ?.play()
            .then(() => console.log("Video playing"))
            .catch((err) => console.error("Video play failed:", err));
        };
      }

      console.log("Camera permission granted and stream started");
    } catch (error: any) {
      console.error("Camera permission denied or error:", error);
      setHasPermission(false);
      setError(error.message || "Failed to access camera");
    } finally {
      setIsWaiting(false);
    }
  };

  const handleTakeSelfie = async () => {
    if (!hasPermission || !stream || !videoRef.current || !canvasRef.current) {
      console.error("Camera not ready");
      return;
    }

    const video = videoRef.current;
    
    // Check if video is actually playing and has dimensions
    if (video.readyState < 2 || video.videoWidth === 0 || video.videoHeight === 0) {
      console.error("Video not ready for capture");
      setError("Video not ready. Please wait a moment and try again.");
      return;
    }

    setIsWaiting(true);

    try {
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");

      if (context && video.videoWidth && video.videoHeight) {
        // Set canvas dimensions to match video
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        // Flip the canvas context horizontally to match the mirrored video
        context.save();
        context.scale(-1, 1);
        context.drawImage(video, -canvas.width, 0, canvas.width, canvas.height);
        context.restore();

        // Convert canvas to base64 image
        const imageDataUrl = canvas.toDataURL("image/jpeg", 0.8);
        setCapturedImage(imageDataUrl);

        // Stop the video stream
        stream.getTracks().forEach((track) => track.stop());
        setStream(null);

        console.log("Selfie captured successfully!");

        setIsWaiting(false);
      } else {
        throw new Error("Canvas context unavailable");
      }
    } catch (error: any) {
      console.error("Error capturing selfie:", error);
      setError("Failed to capture selfie. Please try again.");
    } finally {
      setIsWaiting(false);
    }
  };

  const retakeSelfie = async () => {
    setCapturedImage(null);
    setError(null);
    setVerificationStatus(null);
    setVerificationError("");
    await requestCameraPermission();
  };

  const handleContinue = async () => {
    if (!capturedImage) {
      toast({
        variant: "destructive",
        description: "Please capture a selfie first.",
      });
      return;
    }

    setIsVerifying(true);

    try {
      // Extract base64 data from the data URL
      const base64Data = capturedImage.split(',')[1];
      
      const result = await faceVerification(name, uniqueId, base64Data);

      if (result && result.status === "success") {
        const { verification_result } = result;
        const nameMatch = verification_result?.name_verification?.match;
        const photoMatch = verification_result?.photo_verification?.match;

        if (nameMatch && photoMatch) {
          // Both verifications passed
          setVerificationStatus('success');
          // toast({
          //   description: "KYC verification successful! Proceeding to next step.",
          // });
          // Wait a moment to show success message before proceeding
          setTimeout(() => {
            onComplete();
          }, 2000);
        } else {
          // One or both verifications failed
          setVerificationStatus('error');
          
          if (!nameMatch && !photoMatch) {
            setVerificationError("Name and photo verification both failed. Please ensure you're using the correct identity document and take a clear selfie.");
          } else if (!nameMatch) {
            setVerificationError("Name verification failed. Please ensure the name matches your identity document.");
          } else if (!photoMatch) {
            setVerificationError("We couldn't verify your selfie. Please follow the guidelines and try again.");
          }
        }
      } else {
        setVerificationStatus('error');
        setVerificationError("We couldn't verify your selfie. Please follow the guidelines and try again.");
      }
    } catch (error) {
      console.error("Face verification error:", error);
      setVerificationStatus('error');
      setVerificationError("An error occurred during verification. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="w-[604px] px-6 pt-6 pb-8 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-gray-200 inline-flex flex-col justify-center items-center gap-8 overflow-hidden">
      <div className="self-stretch flex flex-col justify-start items-start gap-6">
        <div className="flex flex-col justify-start items-start gap-1">
          <div className="justify-start text-slate-800 text-xl font-bold font-inter leading-7">
            Selfie KYC
          </div>
          <div className="justify-start text-zinc-400 text-sm font-normal font-inter leading-tight">
            Your selfie will be used only for KYC verification.
          </div>
        </div>
      </div>

      <div className="self-stretch flex flex-col justify-start items-start gap-6">
        <div className="self-stretch flex flex-col justify-start items-start gap-1">
          <div className="justify-start text-slate-800 text-base font-bold font-inter leading-normal">
            Guidelines
          </div>
          <ul className=" ml-4 text-slate-600 flex flex-col gap-1 px-3 text-sm font-light  font-inter leading-tight">
            <li className=" list-disc self-stretch justify-start ">
              Make sure your face is clearly visible in the frame.
            </li>
            <li className=" list-disc self-stretch justify-start ">
              Remove glasses, caps, or masks before capturing your selfie.
            </li>
            <li className=" list-disc self-stretch justify-start ">
              Ensure good lighting and avoid shadows on your face.
            </li>
            <li className=" list-disc self-stretch justify-start ">
              Keep your face centered and avoid background distractions.
            </li>
          </ul>
        </div>
      </div>
      <div className="self-stretch flex flex-col justify-start items-start gap-4">
        <div className="self-stretch h-72 relative bg-gray-100 rounded-lg outline outline-1 outline-offset-[-1px] outline-gray-200 overflow-hidden flex items-center justify-center">
          {!hasPermission && isWaiting ? (
            <div className="flex flex-col items-center gap-2">
              {/* <Image
                src={placeholder_selfie}
                alt="placeholder"
                className="w-full"
              /> */}
              <div className="w-8 h-8 border-2 border-slate-300 border-t-slate-800 rounded-full animate-spin"></div>
              <div className="text-sm text-gray-500">
                Requesting camera access...
              </div>
            </div>
          ) : !hasPermission ? (
            <div className="flex flex-col items-center gap-2">
              <div className="text-6xl">📷</div>
              <div className="text-sm text-red-500">Camera access denied</div>
              <button
                onClick={requestCameraPermission}
                className="text-blue-500 text-sm underline hover:text-blue-700"
              >
                Try again
              </button>
            </div>
          ) : capturedImage ? (
            <img
              src={capturedImage}
              alt="Captured selfie"
              className="w-full h-full object-cover rounded-lg"
            />
          ) : (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover rounded-lg transform scale-x-[-1]" // Mirror effect
                style={{ backgroundColor: '#f3f4f6' }} // Fallback background
                onError={(e) => {
                  console.error("Video error:", e);
                  setError("Video playback error");
                }}
                onLoadStart={() => console.log("Video load started")}
                onLoadedData={() => console.log("Video data loaded")}
                onCanPlay={() => console.log("Video can play")}
                onPlaying={() => console.log("Video is playing")}
              />

              <canvas ref={canvasRef} className="hidden" />
            </>
          )}
        </div>
        
        {/* Verification Status Display */}
        {verificationStatus === 'success' && (
          <div className="self-stretch flex justify-center items-center gap-2">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="10" cy="10" r="10" fill="#3B82F6"/>
              <path d="M6 10L8.5 12.5L14 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className="justify-start text-zinc-400 text-base font-normal font-inter leading-normal">
              Selfie submitted Successfully
            </div>
          </div>
        )}
        
        {verificationStatus === 'error' && (
          <div className="self-stretch p-2 bg-rose-50 rounded-lg inline-flex justify-center items-center gap-2">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="10" cy="10" r="10" fill="#DC2626"/>
              <path d="M13 7L7 13M7 7L13 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className="justify-start text-red-600 text-sm font-normal font-inter leading-tight">
              {verificationError}
            </div>
          </div>
        )}
      </div>

      {hasPermission && !capturedImage && (
        <button
          onClick={handleTakeSelfie}
          disabled={isWaiting}
          className="self-stretch px-10 py-2 bg-white rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1.00)] outline outline-1 outline-offset-[-1px] outline-slate-800 inline-flex justify-center items-center gap-2 hover:bg-gray-50 disabled:bg-gray-100 disabled:cursor-not-allowed transition-colors"
        >
          <div className="justify-start text-slate-800 text-sm font-medium font-inter leading-tight">
            {isWaiting ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-slate-300 border-t-slate-800 rounded-full animate-spin"></div>
                Capturing...
              </div>
            ) : (
              "Take Selfie"
            )}
          </div>
        </button>
      )}

      {capturedImage && verificationStatus !== 'success' && (
        <div className="self-stretch flex gap-4">
          <button
            onClick={retakeSelfie}
            className="flex-1 px-10 py-2 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-gray-300 inline-flex justify-center items-center gap-2 hover:bg-gray-50 transition-colors"
          >
            <div className="justify-start text-gray-600 text-sm font-medium font-inter leading-tight">
              Retake
            </div>
          </button>

          <button
            onClick={handleContinue}
            disabled={isWaiting || isVerifying}
            className="flex-1 px-10 py-2 bg-white rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1.00)] outline outline-1 outline-offset-[-1px] outline-slate-800 inline-flex justify-center items-center gap-2 hover:bg-gray-50 disabled:bg-gray-100 disabled:cursor-not-allowed transition-colors"
          >
            <div className="justify-start text-slate-800 text-sm font-medium font-inter leading-tight">
              {isVerifying ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-slate-300 border-t-slate-800 rounded-full animate-spin"></div>
                  Verifying...
                </div>
              ) : isWaiting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-slate-300 border-t-slate-800 rounded-full animate-spin"></div>
                  Processing...
                </div>
              ) : verificationStatus === 'error' ? (
                "Try Again"
              ) : (
                "Continue"
              )}
            </div>
          </button>
        </div>
      )}

      {!hasPermission && !isWaiting && (
        <div className="self-stretch px-10 py-2 bg-gray-200 rounded-lg inline-flex justify-center items-center gap-2">
          <div className="justify-start text-zinc-400 text-sm font-medium font-inter leading-tight">
            Camera access required
          </div>
        </div>
      )}
    </div>
  );
};

export default Selfie;
