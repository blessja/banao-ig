"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ReCAPTCHA from "react-google-recaptcha";
import Button from "@/components/Button/Button";
import { useToast } from "@/components/ui/use-toast";
import { CustomSpinner, RippleLoader } from "@/svg";
import { login } from "@/services/authentication";
import { isLoggedIn } from "@/services/checkLoggedIn";
import SignupLeft from "@/app/components/SignupLeft";
import sign_up_bg from "@/assets/auth/sign_up_bg.svg";


const SITE_KEY_V3 = process.env.NEXT_PUBLIC_CAPTCHA_KEY_INVISIBLE as string; 
const SITE_KEY_V2 = process.env.NEXT_PUBLIC_CAPTCHA_KEY_VISIBLE as string; 


const Page = () => {
  const pushRouter = useRouter();
  const { toast } = useToast();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);
  const [captchaVisible, setCaptchaVisible] = useState<"invisible" | "visible">("invisible");
  const [token, setToken] = useState(""); 
  const [recaptchaReady, setRecaptchaReady] = useState(false);
  const tokenRefreshRef = useRef<NodeJS.Timeout | null>(null);

  const validateEmail = (value: string) => {
    const trimmedValue = value.trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue.toLowerCase());
  };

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

  const handleChange = (e: any) => {
    setEmail(e.target.value.trim());
  };

  const onEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (captchaVisible === "invisible" && (!token || !recaptchaReady)) {
      await executeV3();
    }

    if (captchaVisible === "visible" && !token) {
      setError("Please complete the CAPTCHA");
      return;
    }

    if (!validateEmail(email)) {
      setError("Invalid email address");
      return;
    }

    setError("");
    setLoading(true);

    const captchaType = captchaVisible === "invisible" ? "v3" : "v2";
    const captchaToken = token;
    const data = await login(email, captchaToken, captchaType);

    if (data.message.startsWith("Captcha verification failed") || data.message.split(" ").includes("failed") && captchaType === "v3") {
      setCaptchaVisible("visible"); 
      setToken("");
      setLoading(false);
    } else if (data.message === "Email sent successfully") {
      // Store email in localStorage before navigation
      localStorage.setItem("email", email);
      pushRouter.push("/login-confirmation");
    } else {
      setError(data.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    const checkLoginStatus = async () => {
      if (await isLoggedIn()) {
        pushRouter.push("/dashboard");
      } else {
        setAuthChecking(false);
      }
    };
    checkLoginStatus();

    // Clear any previous email from localStorage when coming to login page
    // This ensures we start fresh
    if (typeof window !== "undefined") {
      localStorage.removeItem("email");
    }

    const inputs = document.querySelectorAll<HTMLInputElement>("input, textarea, select");
    inputs.forEach((el) => el.addEventListener("focus", handleFirstInteraction, { once: true }));

    return () => {
      inputs.forEach((el) => el.removeEventListener("focus", handleFirstInteraction));
      if (tokenRefreshRef.current) clearInterval(tokenRefreshRef.current);
    };
  }, [handleFirstInteraction, pushRouter]);

  useEffect(() => {
    if (recaptchaReady && captchaVisible === "invisible") {
      executeV3();
      startTokenRefresh();
    }
  }, [recaptchaReady, captchaVisible, executeV3, startTokenRefresh]);

  return (
    <div className="flex justify-center items-center relative">
      {authChecking && <RippleLoader />}

      <div className="w-full md:w-1/2 h-screen max-h-[1024px] hidden md:block relative bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF]"></div>
      <div className="w-full md:w-1/2 h-screen max-h-[1024px]"></div>

      {/* MAIN CONTENT */}
      <div className="absolute max-w-[1600px] w-full max-h-screen overflow-hidden flex">

        <div className="w-full md:w-1/2 hidden md:block">
          <SignupLeft />
        </div>

        <div className="w-full md:w-1/2 flex justify-center items-center">

          <div className="flex flex-col sm:w-140 bg-white border border-gray-300 md:border-none rounded-md items-center h-fit justify-center max-w-md gap-5 md:gap-0 px-6 pt-2 pb-8">
            <form
              className="flex flex-col items-center z-10 w-full px-0 rounded-md pb-4"
              onSubmit={onEmailSubmit}
            >

              <h3 className="w-full text-center md:text-start font-bold text-2xl sm:text-3xl md:text-4 lg:text-3xl xl:text-3xl text-nowrap">
                Welcome back, Sign in
              </h3>
              <p className="w-full text-center md:text-start font-semibold text-sm text-gray-400">
                We suggest using the email address you use at work.
              </p>
              <div className=" w-full pt-4">
                <input
                  type="text"
                  id="base-input"
                  value={email}
                  onChange={handleChange}
                  placeholder="Work email address"
                  className="bg-transparent mt-4 border border-[#E1E2E5] text-gray-900 text-sm rounded-lg block w-full p-2.5 shadow-[2px_2px_0px_0px_#1B69F81A]"
                />

                {error ? <p className="text-red-500 text-xs py-1">
                  {error}
                </p> : ""}
              </div>
              
              {/* Captcha Components - Hidden during loading but maintain spacing */}
              <div className="mb-4">
                {!loading && (
                  <>
                    <div>
                      <ReCAPTCHA
                        sitekey={SITE_KEY_V3}
                        onChange={(t) => t && setToken(t)}
                        size="invisible"
                        className="mb-4"
                      />
                    </div>
                    {captchaVisible === "visible" && (
                      <div>
                        <ReCAPTCHA
                          sitekey={SITE_KEY_V2}
                          onChange={(t) => t && setToken(t)}
                          className="mb-4"
                        />
                      </div>
                    )}
                  </>
                )}
              </div>
              
              <style jsx global>{`
                .grecaptcha-badge {
                  visibility: hidden;
                }
              `}</style>

              <div className="relative w-full inline-block group">
                <Button
                  variant="cubic"
                  disabled={loading}
                  className=" relative active:bg-[#5F6B7A] active:left-[0.18rem] active:top-[0.18rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500 hover:before:translate-x-105 text-white border w-full py-3.5 border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-black "
                >
                  {loading ? (
                    <div className="h-[17.5px] flex justify-center items-center">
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
              <p className="font-normal text-xs">{`Don't`} have an account?</p>
              <p className="font-normal text-xs text-blue-500 underline">
                <Link href="/signup"> Create a new account</Link>
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Page;