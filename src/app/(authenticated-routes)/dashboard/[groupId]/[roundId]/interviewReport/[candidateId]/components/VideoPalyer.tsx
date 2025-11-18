"use client";
import React, { useState, useRef, useEffect, FC } from "react";
import { getCandidateDetails } from "@/services/report";
import axios from "axios";
import loadingGif from "@/assets/report/loading.gif"
import Image from "next/image";
// --- Type Definitions ---
interface Highlight {
  id: number;
  question: string;
  timestamp: number;
  duration: number;
  thumbnail: string;
}

interface PlayIconProps {
  className: string;
}

//helper funtion to format the timestaps for highlights
const formatTime = (timeInSeconds: number): string => {
  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = Math.floor(timeInSeconds % 60);
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0"
  )}`;
};

//dummy data
const DUMMY_HIGHLIGHTS: Highlight[] = [
  {
    id: 1,
    question: "Can you introduce yourself briefly?",
    timestamp: 1,
    duration: 3,
    thumbnail: "https://placehold.co/80x80/FFDDC1/333333?text=Q1",
  },
  {
    id: 2,
    question: "What motivates you the most?",
    timestamp: 4,
    duration: 3,
    thumbnail: "https://placehold.co/80x80/C1E1FF/333333?text=Q2",
  },
  {
    id: 3,
    question: "How do you handle challenges?",
    timestamp: 7,
    duration: 3,
    thumbnail: "https://placehold.co/80x80/C1FFD7/333333?text=Q3",
  },
];

//svg play icon
const PlayIcon: FC<PlayIconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const VideoPlayer = ({ candidateId, roundId }: { candidateId: number; roundId: number }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeHighlight, setActiveHighlight] = useState<number | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSeek = (time: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      if (!isPlaying) {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  // Fetch candidate details and then video URL
  useEffect(() => {
    const fetchVideoUrl = async () => {
      setLoading(true);
      setError(null);
      
      try {
        console.log("VideoPlayer - Fetching candidate details...");
        // First, get candidate details
        const candidate_details = await getCandidateDetails(candidateId, roundId);
        console.log("VideoPlayer - Candidate details:", candidate_details);
        
        if (candidate_details && candidate_details.candidate_details && candidate_details.candidate_details.final_video_url) {
          const final_video_url = candidate_details.candidate_details.final_video_url;
          console.log("VideoPlayer - Final video URL:", final_video_url);
          
          // Then, get presigned URL
          console.log("VideoPlayer - Fetching presigned URL...");
          const response = await axios.get(
            `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/presigned-url?object_name=${final_video_url}`
          );
          
          console.log("VideoPlayer - Presigned URL response:", response.data);
          
          if (response.data && response.data.presigned_url && response.data.presigned_url.url) {
            console.log("VideoPlayer - Setting video URL:", response.data.presigned_url.url);
            setVideoUrl(response.data.presigned_url.url);
          } else {
            setError("Failed to generate video URL");
            console.error("VideoPlayer - Invalid presigned URL response:", response.data);
          }
        } else {
          setError("No video file available");
          console.log("VideoPlayer - No final_video_url in candidate details");
        }
      } catch (error) {
        console.error("VideoPlayer - Error fetching video:", error);
        setError("Failed to load video");
      } finally {
        setLoading(false);
      }
    };

    fetchVideoUrl();
  }, [candidateId, roundId]);

  //automatically update the active-highlights
  useEffect(() => {
    const currentHighlight = DUMMY_HIGHLIGHTS.find(
      (h) =>
        currentTime >= h.timestamp && currentTime < h.timestamp + h.duration
    );
    setActiveHighlight(currentHighlight ? currentHighlight.id : null);
  }, [currentTime]);

  return (
    <div className="w-full flex flex-col items-center justify-center font-sans mt-6">
      <div className="w-full max-w-4xl mx-auto">
        <h2 className="text-[14px] font-bold text-[#152137] mb-4 text-center">
          Video Recording
        </h2>
        
        {/* Centered Video Player */}
        <div className="flex justify-center">
          <div className="w-full max-w-2xl aspect-video relative rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
            {loading ? (
              <div className="w-full h-full flex items-center justify-center bg-gray-50">
                <div className="text-center p-6">
                  <div className="animate-spin rounded-full h-8 w-8 border-2 border-gray-300 border-t-gray-600 mx-auto mb-3"></div>
                  <p className="text-[#152137] font-medium text-sm">Processing</p>
                  <p className="text-[#818793] text-xs mt-1">Loading video content...</p>
                </div>
              </div>
            ) : error ? (
              <div className="w-full h-full flex items-center justify-center bg-gray-50">
                <div className="w-72 inline-flex flex-col justify-start items-center gap-3">
                  <Image className="w-36 h-36" src={loadingGif} width={150} height={150} alt="laoding"/>
                  <div className="self-stretch flex flex-col justify-start items-center gap-2">
                    <div className="self-stretch justify-start text-black text-base font-bold font-['Inter'] leading-normal whitespace-nowrap">Please wait while we process the video</div>
                    <div className="self-stretch text-center justify-start text-gray-700 text-sm font-normal font-['Inter'] leading-tight">This may take some time.</div>
                  </div>
                </div>
              </div>
            ) : videoUrl ? (
              <>
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover bg-black"
                  onTimeUpdate={handleTimeUpdate}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onError={(e) => {
                    console.error("Video playback error:", e);
                    setError("Video playback failed");
                  }}
                  controls
                  crossOrigin="anonymous"
                  preload="metadata"
                >
                  <source src={videoUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {/* Play Button Overlay (only when paused and video is loaded) */}
                {!isPlaying && (
                  <div
                    className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 transition-opacity duration-200 cursor-pointer"
                    onClick={handlePlayPause}
                  >
                    <div className="bg-white/20 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center hover:bg-white/30 transition-colors">
                      <PlayIcon className="w-8 h-8 text-white ml-1" />
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-50">
                <div className="text-center p-6">
                  <div className="animate-spin rounded-full h-8 w-8 border-2 border-gray-300 border-t-gray-600 mx-auto mb-3"></div>
                  <p className="text-[#152137] font-medium text-sm">Processing</p>
                  <p className="text-[#818793] text-xs mt-1">Preparing video...</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Questions/Highlights Section */}
        {/* <div className="w-full md:w-2/4 flex flex-col h-[400px]">
          <div className="bg-blue-600 text-white font-bold py-3 px-4 rounded-t-lg">
            Questions
          </div>
          <div className="flex-1 border border-gray-200 rounded-b-lg overflow-y-auto">
            {DUMMY_HIGHLIGHTS.map((highlight) => (
              <div
                key={highlight.id}
                onClick={() => handleSeek(highlight.timestamp)}
                className={`flex items-center p-3 cursor-pointer border-l-4 transition-all duration-200 ${
                  activeHighlight === highlight.id
                    ? "bg-blue-50 border-blue-500"
                    : "hover:bg-gray-50"
                }`}
              >
                <img
                  src={highlight.thumbnail}
                  alt="thumbnail"
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div className="flex-1">
                  <p
                    className={`text-sm ${
                      activeHighlight === highlight.id
                        ? "font-semibold text-blue-800"
                        : "text-gray-700"
                    }`}
                  >
                    {highlight.question}
                  </p>
                  <div className="mt-1">
                    <span className="text-xs bg-gray-200 text-gray-600 font-mono px-2 py-1 rounded-full">
                      {formatTime(highlight.timestamp)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default VideoPlayer;