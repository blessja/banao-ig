"use client";
import React, { useEffect, useState } from "react";
import Button from "@/components/Button/Button";
import { useRouter } from "next/navigation";
import { CheckedCirlceIcon, CustomSpinner } from "@/svg";
import { useToast } from "@/components/ui/use-toast";
import { signup, email_confirm } from "@/services/authentication"; // Import the necessary functions
import { useDispatch } from "react-redux";
import { updateCheckLoggedIn } from "@/store/slices/authSlice";
import SignupLeft from "@/app/components/SignupLeft";

const Page = () => {
  const [email, setEmail] = useState("");
  const pushRouter = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showResend, setShowResend] = useState(false);
  const { toast } = useToast();
  const dispatch = useDispatch();

  // Fetch the email from local storage when the component mounts
  useEffect(() => {
    setEmail(localStorage.getItem("email") || "");
  }, []);

  // Update the code state as the user types
  function handleChange(e: any) {
    setCode(e.target.value);
  }

  // Set a timer to show the resend OTP option after 30 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowResend(true);
    }, 30000);
    return () => clearTimeout(timer);
  }, []);

  // Function to handle the OTP submission
  const POST_Function = async () => {
    setLoading(true);
    try {
      const data = await email_confirm(email, code);
      if (data.status === "success") {
        dispatch(updateCheckLoggedIn(true));
        toast({
          description: (
            <div className="flex gap-2 items-center">
              <CheckedCirlceIcon />
              <p>Verification Successful</p>
            </div>
          ),
          variant: "success",
          duration: 600,
        });

        // track if token available in localstorage then redirect to invite register page
        if (localStorage.getItem("token")) {
          pushRouter.push(`/invite-register`);
        } else {
          pushRouter.push(`/name-register`);
        }
      } else {
        setError("Invalid OTP");
        setTimeout(() => {
          setError("");
        }, 2000);
      }
    } catch (error) {
      setError("Invalid OTP");
      setTimeout(() => {
        setError("");
      }, 2000);
    } finally {
      setLoading(false);
    }
  };
  
  // Function to resend the OTP
  const resendOtp = async () => {
    setLoading(true);
    const data = await signup(email);
    setLoading(false);

    if (data.message === "Email sent successfully") {
      setShowResend(false); // Hide the resend button
      toast({
        description: "OTP has been resent to your email.",
        variant: "default",
      });
      setTimeout(() => setShowResend(true), 30000); // Reset the timer for another 30 seconds
    } else {
      toast({
        description: "Failed to resend OTP. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Function to handle form submission
  const onFormSubmit = (e: any) => {
    e.preventDefault();
    if (code === "") {
      setError("Please Enter OTP");
      setTimeout(() => {
        setError("");
      }, 2000);
    } else if (code.length !== 6) {
      setError("Please Enter a valid OTP");
      setTimeout(() => {
        setError("");
      }, 2000);
    } else {
      POST_Function();
    }
  };

  return (
    <div className="flex justify-center items-center relative">

      <div className="w-full md:w-1/2 h-screen max-h-[1024px] hidden md:block relative bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF]"></div>
      <div className="w-full md:w-1/2 h-screen max-h-[800px]"></div>

      <div className="absolute max-w-[1600px] w-full max-h-screen overflow-hidden flex">

        <div className="w-full md:w-1/2 h-screen hidden md:block">
          <SignupLeft />
        </div>

        <div className="w-full md:w-1/2 flex items-center justify-center">
          <div className="flex flex-col w-140 rounded-md px-6 pt-2 pb-8 items-center min-h-screen mt-0 justify-center max-w-md m-auto gap-5">

            <form
              className="flex flex-col items-left z-10 w-full px-0 rounded-md"
              onSubmit={onFormSubmit}
            >
              <h3 className="font-bold text-3xl text-nowrap">
                Check your email for a code
              </h3>
              <p className="font-semibold text-sm text-gray-400">
                {`We’ve sent a 6-digit code to ${email}`}
              </p>
              <div className="mb-5 w-full pt-4">
                <input
                  autoComplete="off"
                  type="text"
                  id="base-input"
                  value={code}
                  onChange={handleChange}
                  placeholder="Code"
                  className="bg-transparent mt-4 border border-[#E1E2E5] text-gray-900 text-sm rounded-lg block w-full p-2.5 shadow-[2px_2px_0px_0px_#1B69F81A]"
                />
                {error && (
                  <p className="text-red-500 text-sm py-1 italic">{error}</p>
                )}
              </div>
              <div className="relative w-full inline-block group">
                <Button
                  type="submit"
                  variant="cubic"
                  className=" relative active:bg-[#5F6B7A] active:left-[0.18rem]  active:top-[0.18rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-105 text-white border w-full py-3.5 border-slate-800 text-sm font-medium leading-tight bg-black"
                >
                  {loading ? (
                    <div className="h-[18px] flex justify-center items-center">
                      <CustomSpinner />
                    </div>
                  ) : (
                    "Continue"
                  )}
                </Button>
                <button
                  className="absolute inset-0 h-9 w-full bg-white border border-black -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                  id="shadow-button"
                ></button>
              </div>
            </form>

            <div className="flex flex-col items-start mt-4 text-left w-full">
              {showResend ? (
                <button
                  onClick={resendOtp}
                  className="font-normal text-xs text-blue-500 underline"
                >
                  Resend OTP
                </button>
              ) : (
                <p className="font-normal text-xs text-gray-500">
                  Can’t find code? Check your spam folder
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Page;