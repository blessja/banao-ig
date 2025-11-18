"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import background from "@/assets/LandingPageBackgrounds2.png";
import Button from "@/components/Button/Button";
import complete from "@/assets/completedtest.png";
import { RippleLoader } from "@/svg";
import { evaluate_assessment } from "@/services/assessment";
import { CheckedCirlceIcon } from "@/svg";
import emoji1 from "@/assets/1.png";
import emoji2 from "@/assets/2.png";
import emoji3 from "@/assets/3.png";
import emoji4 from "@/assets/4.png";
import emoji5 from "@/assets/5.png";
import { useToast } from "@/components/ui/use-toast";
import { Input } from "@/components/ui/input";
import { candidateFeedbackAPI } from "@/services/interview";
import { MoveRight } from "lucide-react";
import linkdin from "../../../../assets/dashboard/icons/linkdin2.svg";

const Page = () => {
  const router = useRouter();
  const searchParams =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search)
      : new URLSearchParams();
  const [token, setToken] = useState(searchParams.get("token") || "");
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [selectedRatingError, setSelectedRatingError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [feedbackError, setFeedbackError] = useState("");
  const [loading, setloading] = useState(false);

  useEffect(() => {
    const interviewToken = searchParams.get("token") || "";
    setToken(interviewToken);
    console.log("Fetched Token:", interviewToken);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFeedback(e.target.value);
  };

  const exitFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch((err) => {
        console.error("Error exiting fullscreen:", err);
      });
    }
  };


  const handleSubmit = async () => {
    setloading(true);


    if (selectedRating === null) {
      setSelectedRatingError("Please rate from 1 to 5");
    }
    if (!feedback) {
      setFeedbackError("This field is required");
    }
    if (selectedRating === null || !feedback) {
      setloading(false);
      return;
    }
    if (token) {
      const payload = {
        token,
        feedback,
        rating: selectedRating,
      };

      try {
        const response = await candidateFeedbackAPI(
          payload.token,
          payload.feedback,
          payload?.rating || 0
        );
        exitFullscreen()
        router.push("/");
        setloading(false);
      } catch (error) {
        setloading(false);
        console.error("Error submitting feedback:", error);
      }
    } else {
      setloading(false);
      console.error("Token or Rating is missing");
    }
  };
  // const { toast } = useToast();

  useEffect(() => {
    console.log(token);
    const fetchDataAndInitialize = async () => {
      if (token != "") {
        console.log("Running");
      } else {
      }
    };
    fetchDataAndInitialize();
  }, []);

  // if (loading) return  <RippleLoader />;

  return (
    <>
      <div className="bg-white h-[calc(100vh-7rem)]  mt-4 w-full flex justify-center items-start overflow-y-auto">
        {loading && <RippleLoader />}
        <div className="w-full max-w-none flex flex-col items-center pb-8 pt-24">
          <div className="relative flex flex-col justify-center max-w-[550px] bg-white min-h-full">
            <div className="py-6 mt-10 flex flex-col items-center w-full">
              <div className="self-stretch text-center justify-start text-[#1A2233] text-[32px] font-bold leading-10">
                Test Completed Successfully 🎉
              </div>
              <div className="mt-2 text-[#000000] font-400 text-[20px] text-center">
                Thank you for participating in our AI-driven assessment. 
              </div>
            </div>

            <div className="mt-2 text-[#000000] font-400 text-[16px] w-full border px-4 border-[#ECEDEF] rounded-lg shadow-[0_2px_4px_#1B69F81A] flex flex-col">
              <div className="flex justify-between mt-5">
                {["terrible", "bad", "okay", "good", "amazing"].map(
                  (_, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedRating(index + 1)} // Set the numeric rating
                      className={`w-16 h-16 border border-gray-200 rounded-lg flex flex-col items-center justify-center transition-colors duration-500 ${selectedRating === index + 1
                          ? "bg-gradient-to-r from-[#ED84EF] to-[#FFC86B]"
                          : "bg-white"
                        }`}
                    >
                      <Image
                        src={
                          [emoji1, emoji2, emoji3, emoji4, emoji5][
                          index
                          ]
                        }
                        alt={`Rating ${index + 1}`}
                        className="w-6 h-6 mt-3"
                      />
                      <h1 className="text-center text-xs mt-3 mb-3 capitalize">
                        {
                          [
                            "terrible",
                            "bad",
                            "okay",
                            "good",
                            "amazing",
                          ][index]
                        }
                      </h1>
                    </button>
                  )
                )}

              </div>
              {selectedRatingError !== null &&
                selectedRatingError !== undefined && (
                  <p className="text-red-600 text-[12px] font-normal font-inter leading-tight mt-2">{selectedRatingError}</p>
              )}

              <div className="mt-4 relative w-full">
                <p className="text-[16px] mb-2 text-[#596171]">Help us improve—share your feedback.</p>
                <Input
                  value={feedback}
                  onChange={handleInputChange}
                  className="border py-5 rounded w-full shadow-[2px_2px_0px_0px_#1B69F81A]"
                  placeholder="Have feedback? Let us know."
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSubmit();
                  }}
                />
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="absolute right-2 top-1/2 px-2 py-0.5 rounded hover:bg-[#1B69F81A] transition border border-[#A2C2FC] shadow-[2px_2px_0px_0px_#1B69F81A] flex items-center justify-center"
                  aria-label="Submit feedback"
                >
                  <MoveRight size={20} className="text-[#4283F9]" />
                </button>
                {feedbackError !== null && (
                  <p className="text-red-600 text-[12px] font-normal font-inter leading-tight mt-2">
                    {feedbackError}
                  </p>
                )}
              </div>

              {/* LinkedIn Connect Section - Now inside the same container */}
              <div className="w-full border-gray-200 py-6 flex flex-col items-center gap-6 ">

                <button className="w-full px-10 py-3 bg-blue-600 hover:bg-blue-700 transition-colors rounded-lg shadow-[4px_4px_0px_0px_rgba(162,194,252,1.00)] flex justify-center items-center gap-2">
                  {/* <Linkedin color="white" /> */}
                  <Image src={linkdin} alt="LinkedIn Logo" className="w-5 h-5" />
                  <a
                    href="https://www.linkedin.com/company/interviewgod"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white text-sm font-medium font-['Inter'] leading-tight cursor-pointer"
                  >
                    Share your experience 
                  </a>
                </button>
                <span className="text-[16px]  text-[#737780]">Stay updated with expert assignment tips. 💯</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;