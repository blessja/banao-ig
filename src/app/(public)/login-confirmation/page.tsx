"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Button from "@/components/Button/Button";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
import { CheckedCirlceIcon, CustomSpinner } from "@/svg";
import { RippleLoader } from "@/svg";
import ReCAPTCHA from "react-google-recaptcha";

// Import the login function
import { login, login_confirm, detail } from "@/services/authentication";
import { setUser, updateCheckLoggedIn } from "@/store/slices/authSlice";
import { useDispatch } from "react-redux";
import SignupLeft from "@/app/components/SignupLeft";

const SITE_KEY_V3 = process.env.NEXT_PUBLIC_CAPTCHA_KEY_INVISIBLE as string; 
const SITE_KEY_V2 = process.env.NEXT_PUBLIC_CAPTCHA_KEY_VISIBLE as string; 

const Page = () => {
  const pushRouter = useRouter();
  const [code, setCode] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(30);
  const { toast } = useToast();
  const dispatch = useDispatch();

  // Captcha states
  const [captchaVisible, setCaptchaVisible] = useState<"invisible" | "visible">("invisible");
  const [token, setToken] = useState(""); 
  const [recaptchaReady, setRecaptchaReady] = useState(false);
  const tokenRefreshRef = useRef<NodeJS.Timeout | null>(null);

  const loadRecaptchaScript = useCallback(() => {
    if (window.grecaptcha || document.querySelector("script[src*='recaptcha/api.js']")) {
      return;
    }
    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${SITE_KEY_V3}`;
    script.async = true;
    script.defer = true;
    script.onload = () => setRecaptchaReady(true);
    script.onerror = () => {
      setError("Failed to load reCAPTCHA. Please refresh and try again.");
    };
    document.head.appendChild(script);
  }, []);

  const executeV3 = useCallback(async () => {
    if (!window.grecaptcha) return;
    try {
      const newToken = await window.grecaptcha.execute(SITE_KEY_V3, { action: "submit" });
      setToken(newToken);
    } catch (err) {
      console.error("v3 execute failed → switching to visible v2:", err);
      setCaptchaVisible("visible");
    }
  }, []);

  const startTokenRefresh = useCallback(() => {
    if (tokenRefreshRef.current) clearInterval(tokenRefreshRef.current);
    tokenRefreshRef.current = setInterval(executeV3, 90_000);
  }, [executeV3]);

  const handleFirstInteraction = () => {
    if (!recaptchaReady) loadRecaptchaScript();
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      setEmail(localStorage.getItem("email") || "");
    }

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    // Load captcha script and setup event listeners
    const inputs = document.querySelectorAll<HTMLInputElement>("input, textarea, select, button");
    inputs.forEach((el) => el.addEventListener("focus", handleFirstInteraction, { once: true }));
    inputs.forEach((el) => el.addEventListener("click", handleFirstInteraction, { once: true }));

    return () => {
      clearInterval(interval);
      inputs.forEach((el) => el.removeEventListener("focus", handleFirstInteraction));
      inputs.forEach((el) => el.removeEventListener("click", handleFirstInteraction));
      if (tokenRefreshRef.current) clearInterval(tokenRefreshRef.current);
    };
  }, [handleFirstInteraction]);

  useEffect(() => {
    if (timer === 0) {
      setTimer(0);
    }
  }, [timer]);

  useEffect(() => {
    if (recaptchaReady && captchaVisible === "invisible") {
      executeV3();
      startTokenRefresh();
    }
  }, [recaptchaReady, captchaVisible, executeV3, startTokenRefresh]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setCode(e.target.value);
  }

  const check_detail = async () => {
    const data = await detail();
    if (data.status === "error") {
      pushRouter.push(`/get-workspace`);
    } else if (data.status === "success") {
      pushRouter.push(`/checkWorkplace`);
    }
  };

  const POST_Function = async () => {
    setLoading(true);
    const data = await login_confirm(email, code);

    console.log("Login confirm response:", data);
    console.log("Status:", data?.status);
    console.log("Message:", data?.message);
    console.log("Body:", data?.body);

    // set role in local storage
    localStorage.setItem("user_role", data?.role || null);
    
    if (data?.status === "success") {
      await fetch("/api/auth/setToken", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token: data.auth_token }),
      });
      dispatch(updateCheckLoggedIn(true));
      dispatch(setUser({id: data.user_id, name : null}))
      await check_detail();
      setLoading(false);
    } else {
      // Check for OTP mismatch in multiple possible locations
      const message = data?.message || data?.body?.message || "";
      
      if (message === "Otp Not Verified") {
        toast({
          description: (
            <div className="flex gap-2 items-center">
              <CheckedCirlceIcon />
              <p>Otp Not Verified</p>
            </div>
          ),
          variant: "destructive",
          duration: 600,
        });
        setLoading(false);
      } else if (message === "OTP does not match" || message.includes("OTP does not match")) {
        toast({
          description: (
            <div className="flex gap-2 items-center">
              <CheckedCirlceIcon />
              <p>Wrong OTP. Please try again.</p>
            </div>
          ),
          variant: "destructive",
          duration: 2000,
        });
        setError("Wrong OTP");
        setTimeout(() => setError(""), 2000);
        setLoading(false);
      } else if (data?.statusCode === 400 && data?.body?.message === "OTP does not match") {
        toast({
          description: (
            <div className="flex gap-2 items-center">
              <CheckedCirlceIcon />
              <p>Wrong OTP. Please try again.</p>
            </div>
          ),
          variant: "destructive",
          duration: 2000,
        });
        setError("Wrong OTP");
        setTimeout(() => setError(""), 2000);
        setLoading(false);
      } else {
        console.log("Redirecting to signup, unhandled error:", data);
        pushRouter.push(`/signup`);
      }
    }

    setLoading(false);
  };

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code === "") {
      setError("Please Enter OTP");
      setTimeout(() => setError(""), 2000);
    } else if (code.length !== 6) {
      setError("Please Enter a valid OTP");
      setTimeout(() => setError(""), 2000);
    } else {
      POST_Function();
    }
  };

  const resendOtp = async () => {
    // Ensure we have a captcha token before resending
    if (captchaVisible === "invisible" && (!token || !recaptchaReady)) {
      await executeV3();
    }

    if (captchaVisible === "visible" && !token) {
      toast({
        description: (
          <div className="flex gap-2 items-center">
            <CheckedCirlceIcon />
            <p>Please complete the CAPTCHA first</p>
          </div>
        ),
        variant: "destructive",
        duration: 2000,
      });
      return;
    }

    setLoading(true);
    const captchaType = captchaVisible === "invisible" ? "v3" : "v2";
    const captchaToken = token;
    
    const data = await login(email, captchaToken, captchaType);
    setLoading(false);

    if (data.message.startsWith("Captcha verification failed") || 
        (data.message.split(" ").includes("failed") && captchaType === "v3")) {
      setCaptchaVisible("visible"); 
      setToken("");
      toast({
        description: (
          <div className="flex gap-2 items-center">
            <CheckedCirlceIcon />
            <p>Captcha verification failed. Please complete the visible captcha.</p>
          </div>
        ),
        variant: "destructive",
        duration: 3000,
      });
    } else if (data.message === "Email sent successfully") {
      setTimer(30); 
      toast({
        description: (
          <div className="flex gap-2 items-center">
            <CheckedCirlceIcon />
            <p>OTP resent successfully</p>
          </div>
        ),
        variant: "success",
        duration: 2000,
      });
    } else {
      toast({
        description: (
          <div className="flex gap-2 items-center">
            <CheckedCirlceIcon />
            <p>Error Resending OTP</p>
          </div>
        ),
        variant: "destructive",
        duration: 2000,
      });
    }
  };

  return (
    <div className="flex justify-center items-center relative">
      {loading && <RippleLoader />}

      <div className="w-full md:w-1/2 h-screen max-h-[1024px] hidden md:block relative bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF]"></div>
      <div className="w-full md:w-1/2 h-screen max-h-[1024px]"></div>

      <div className="absolute max-w-[1600px] w-full max-h-screen overflow-hidden flex">

        <div className="w-full md:w-1/2 h-screen hidden md:block">
          <SignupLeft />
        </div>

        <div className="w-full md:w-1/2 flex items-center justify-center">
          <div className="w-[90%] sm:w-140 flex flex-col bg-white border md:border-none border-gray-300 rounded-md px-6 pt-2 pb-8 items-center h-fit my-16 justify-center max-w-md m-auto gap-3">
            <form
              className="flex flex-col items-left z-10 w-full px-0 rounded-md"
              onSubmit={onFormSubmit}
            >
              <h3 className="font-bold text-3xl text-left sm:text-nowrap">
                Check your email for a code
              </h3>
              <p className="font-semibold text-sm text-gray-400">
                {`We've sent a 6-digit code to`} {email}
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
                  <p className="text-red-500 dur text-sm py-1 italic">{error}</p>
                )}
              </div>

              {/* Captcha Components */}
              <div>
                <ReCAPTCHA
                  sitekey={SITE_KEY_V3}
                  onChange={(t) => t && setToken(t)}
                  size="invisible"
                  className="mb-4"
                />
              </div>
              {captchaVisible === "visible" && (
                <div className="mb-4">
                  <ReCAPTCHA
                    sitekey={SITE_KEY_V2}
                    onChange={(t) => t && setToken(t)}
                    className="mb-4"
                  />
                </div>
              )}
              <style jsx global>{`
                .grecaptcha-badge {
                  visibility: hidden;
                }
              `}</style>

              <div className="relative w-full inline-block group">
                <Button
                  type="submit"
                  variant="cubic"
                  className=" relative active:bg-[#5F6B7A] active:left-[0.18rem]  active:top-[0.18rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-105 text-white border w-full py-3.5 border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-black"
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
                  className="absolute inset-0 h-9 w-full bg-white border active:bg-[#5F6B7A] border-black -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                  id="shadow-button"
                ></button>
              </div>
            </form>

            <div className="mt-4 text-center">
              {timer > 0 ? (
                <p className="font-normal text-xs text-gray-500">
                   Can&apos;t find code? Check your spam folder
                </p>
              ) : (
                <button
                  onClick={resendOtp}
                  disabled={loading}
                  className="font-normal text-xs text-blue-500 underline disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Resending..." : "Resend OTP"}
                </button>
              )}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Page;