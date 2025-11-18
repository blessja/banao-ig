"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import background from "@/assets/LandingPageBackgrounds2.png";
import companyLogo from "@/assets/interviewgod-logo.png";
import Button from "@/components/Button/Button";
import GoogleIcon from "@/svg/custom/google";
import Apple from "@/svg/custom/apple";
import { useToast } from "@/components/ui/use-toast";
import sign_up_bg from "@/assets/auth/sign_up_bg.svg";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CustomSpinner, RippleLoader } from "@/svg";
import { CheckedCirlceIcon } from "@/svg";
import ReCAPTCHA from "react-google-recaptcha";
import { check_invite, signup } from "@/services/authentication";
import { isLoggedIn } from "@/services/checkLoggedIn";
import SignupLeft from "@/app/components/SignupLeft";

const Page = () => {
  const pushRouter = useRouter();
  const [email, setEmailState] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [captchaLoader, setCaptchaLoader] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);
  const [invisibleCaptchaToken, setInvisibleCaptchaToken] = useState("");
  const [visibleCaptchaToken, setVisibleCaptchaToken] = useState("");
  const [CaptchaVisible, setCaptchaVisible] = useState<any>("invisible");
  const [inviteToken, setInviteToken] = useState<string | null>(null);
  const [disableBtn, setDisableBtn] = useState(false);

  const captchaKeyInvisible = `${process.env.NEXT_PUBLIC_CAPTCHA_KEY_INVISIBLE}`;
  const captchaKeyVisible = `${process.env.NEXT_PUBLIC_CAPTCHA_KEY_VISIBLE}`;

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    console.log(searchParams.get("token")); // price_descending
    var token = searchParams.get("token");
    setInviteToken(token);
    localStorage.setItem("token", token || "");
  }, []);

  const { toast } = useToast();
  //store token
  function handleChange(e: any) {
    const newEmail = e.target.value;
    setEmailState(newEmail);
    
    // Clear error when user starts typing
    if (error) {
      setError("");
    }
    
    // Show validation error if user has typed something and it's invalid
    if (newEmail && !validateEmail(newEmail)) {
      // Check if it contains + for more specific error message
      if (newEmail.includes('+')) {
        setError("Email aliases with '+' symbol are not allowed. Please use your primary email address.");
      } else {
        setError("Please enter a valid email address (e.g., name@company.com)");
      }
    }
  }

  const validateEmail = (email: string) => {
    // Email validation regex - does not allow + symbol (email aliases)
    const re = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const trimmedEmail = String(email).toLowerCase().trim();
    
    // Check if email contains + symbol (reject email aliases)
    if (trimmedEmail.includes('+')) {
      console.log('Validating email:', email, 'Result: false (contains +)');
      return false;
    }
    
    const isValid = re.test(trimmedEmail);
    console.log('Validating email:', email, 'Result:', isValid); // Debug log
    return isValid;
  };
  const onCaptchaChangeInvisible = (token: string | null) => {
    if (token) {
      setInvisibleCaptchaToken(token);
    }
  };

  const onCaptchaChangeVisible = (token: string | null) => {
    if (token) {
      setVisibleCaptchaToken(token);
    }
  };

  useEffect(() => {
    (async () => {
      if (inviteToken) {
        const isInvite = await check(inviteToken);

        if (!isInvite) {
          toast({
            description: (
              <div className="flex gap-2 items-center">
                <CheckedCirlceIcon />
                <p>Invalid invite token</p>
              </div>
            ),
            variant: "destructive",
          });

          setDisableBtn(true);
        }
      }
    })();
  }, [inviteToken]);

  useEffect(() => {
    setCaptchaLoader(true);
    const loadRecaptchaScript = () => {
      if (!window.grecaptcha) {
        const script = document.createElement("script");
        script.src = `https://www.google.com/recaptcha/api.js?render=${captchaKeyInvisible}`;
        script.async = true;
        script.onload = () => {
          executeInvisibleCaptcha(); // Call captcha execution after script loads
        };
        document.body.appendChild(script);
      } else {
        executeInvisibleCaptcha();
      }
    };

    const executeInvisibleCaptcha = () => {
      if (CaptchaVisible === "invisible" && window.grecaptcha) {
        window.grecaptcha.ready(() => {
          window.grecaptcha
            .execute(captchaKeyInvisible, { action: "submit" })
            .then((token: string) => {
              if (token) {
                setInvisibleCaptchaToken(token);
                setCaptchaLoader(false);
              } else {
                // If token fails, switch to visible captcha
                setCaptchaVisible("normal");
                setCaptchaLoader(false);
              }
            });
        });
      } else {
        setCaptchaLoader(false);
      }
    };

    loadRecaptchaScript();
  }, [CaptchaVisible]);

  const onEmailSubmit = (e: any) => {
    e.preventDefault();

    // Validate email first before anything else
    if (!email || email.trim() === "") {
      setError("Please enter your email address");
      return;
    }
    
    if (!validateEmail(email)) {
      // Check if it contains + for more specific error message
      if (email.includes('+')) {
        setError("Email aliases with '+' symbol are not allowed. Please use your primary email address.");
      } else {
        setError("Please enter a valid email address (e.g., name@company.com)");
      }
      return;
    }

    if (!invisibleCaptchaToken && !visibleCaptchaToken) {
      toast({
        description: (
          <div className="flex gap-2 items-center">
            <p>Please complete the CAPTCHA</p>
          </div>
        ),
        variant: "destructive",
      });
      return;
    }
    
    // Email is valid, proceed with submission
    setError("");
    POST_Function();
  };

  const check = async (token: any) => {
    const data = await check_invite(token);
    if (data.status == "success") {
      return true;
    } else {
      return false;
    }
  };

  const POST_Function = async () => {
    // Double-check email validation before API call
    if (!email || email.trim() === "") {
      setError("Please enter your email address");
      setLoading(false);
      return;
    }
    
    if (!validateEmail(email)) {
      // Check if it contains + for more specific error message
      if (email.includes('+')) {
        setError("Email aliases with '+' symbol are not allowed. Please use your primary email address.");
      } else {
        setError("Please enter a valid email address (e.g., name@company.com)");
      }
      setLoading(false);
      return;
    }

    setLoading(true);

    const captchaType = invisibleCaptchaToken ? "v3" : "v2";
    const captchaToken = invisibleCaptchaToken || visibleCaptchaToken;

    const data = await signup(email, captchaToken, captchaType);

    if (
      data.message.startsWith("Captcha verification failed") ||
      (data.message.split(" ").includes("failed") && captchaType === "v3")
    ) {
      setCaptchaVisible("normal");
      setLoading(false);
      setInvisibleCaptchaToken("");
    } else if (data.account_exists) {
      pushRouter.push(`/login-confirmation`);
    } else if (data.account_exists === false) {
      pushRouter.push(`/email-confirmation`);
    } else {
      setError(data.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    const checkLoginStatus = async () => {
      const loggedIn = await isLoggedIn();
      if (loggedIn) {
        pushRouter.push("/dashboard");
      } else {
        setAuthChecking(false);
      }
    };

    checkLoginStatus();
  }, [pushRouter]);

  // if (authChecking) {
  //   // Render a loader or placeholder while checking auth status
  //   return (
  //     <div className="flex justify-center items-center h-screen">
  //       <RippleLoader />
  //     </div>
  //   );
  // }

  return (
    <div className="flex justify-center items-center relative">
      {authChecking || (captchaLoader && <RippleLoader />)}

      <div className="w-full md:w-1/2 h-screen max-h-[1024px] hidden md:block relative bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF]">
        {/* <Image
          src={sign_up_bg}
          alt="sign_up_pic"
          className="absolute bottom-0 left-0 -z-1"
        /> */}
      </div>
      <div className="w-full md:w-1/2 h-screen max-h-[1024px]"></div>

      <div className="absolute max-w-[1600px] w-full max-h-screen overflow-hidden flex">
        <div className="w-full md:w-1/2 h-screen hidden md:block">
          <SignupLeft />
        </div>

        <div className="w-full md:w-1/2 flex flex-col items-center justify-center">

          <div className="flex flex-col w-140 rounded-md px-6 pt-2 pb-8 items-center min-h-screen mt-0 justify-center max-w-md m-auto gap-5">
            
            <form
              className="flex flex-col  items-center z-10 w-full px-0 rounded-md"
              onSubmit={onEmailSubmit}
            >
              {/* <div className="relative ">
                <Image
                  className="relative py-4"
                  src={companyLogo} // replace with your image path
                  alt="Description of the image"
                />
              </div> */}
              <h3 className="w-full text-center md:text-start font-bold text-2xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-4xl text-nowrap ">
                First, enter your email
              </h3>
              <p className="w-full font-semibold text-start text-sm text-gray-400 ">
                We suggest using the email address you use at work.
              </p>
              <div className="w-full mt-5">
                <input
                  type="text"
                  id="base-input"
                  value={email}
                  onChange={handleChange}
                  placeholder="Work email address"
                  className="bg-transparent mt-4 border border-[#E1E2E5]  text-gray-900 text-sm rounded-lg  block w-full p-2.5 shadow-[2px_2px_0px_0px_#1B69F81A]"
                />
                {error ? (
                  <p className="text-red-500 text-xs py-1">{error}</p>
                ) : (
                  ""
                )}
              </div>
              <div>
                <ReCAPTCHA
                  sitekey={captchaKeyInvisible}
                  onChange={onCaptchaChangeInvisible}
                  size="invisible"
                  className="mb-4"
                />
              </div>
              {CaptchaVisible === "normal" && (
                <div>
                  <ReCAPTCHA
                    sitekey={captchaKeyVisible}
                    onChange={onCaptchaChangeVisible}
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
                  variant="cubic"
                  disabled={loading || disableBtn}
                  type="submit"
                  className=" relative active:bg-[#5F6B7A] active:left-1 active:top-1 before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-105 text-white border w-full py-3.5 border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-black  "
                >
                  {loading ? (
                    <div className="h-[18px] flex justify-center items-center">
                      <CustomSpinner />
                    </div>
                  ) : (
                    "Continue"
                  )}
                </Button>
                <div
                  className="absolute inset-0 h-9 w-full bg-white border pointer-events-none border-black -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                  id="shadow-button"
                ></div>
              </div>
            </form>
            {/* <div className="w-full flex flex-row items-center justify-center h-1 mb-6">
          <hr className="h-px my-8 bg-gray-200 border-0 w-full dark:bg-gray-700" />
          <span className="font-semibold mx-3 text-sm"> OR</span>
          <hr className="h-px my-8 bg-gray-200 border-0 w-full dark:bg-gray-700" />{" "}
        </div>

        <div className="flex flex-col z-10 w-full gap-4">
          <div className="relative w-full inline-block group">
            <Button
              variant="cubic"
              className="relative active:bg-[#F8F8F8] active:left-1 active:top-1 overflow-visible py-3.5 border-blue-500 text-sm font-medium font-helvetica-neue leading-tight bg-white w-full border text-blue-500"
            >
              <span className="absolute inset-0 overflow-hidden ">
                <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105 "></span>
              </span>
              <p>
                <GoogleIcon className="inline" /> Continue With Google
              </p>
            </Button>
            <button
              className="absolute peer-active:bg-white inset-0 h-9 w-full bg-blue-500 border border-blue-500 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
              id="shadow-button"
            ></button>
          </div>
          <div className="relative w-full inline-block group">
            <Button
              variant="cubic"
              className="relative active:bg-[#F8F8F8] active:left-[0.20rem] active:top-[0.20rem] overflow-visible py-3.5 border-black text-sm font-medium font-helvetica-neue leading-tight bg-white w-full border text-black"
            >
              <span className="absolute inset-0 overflow-hidden">
                <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
              </span>
              <p className="flex">
                <Apple className="inline" />
                <span className="pt-[0.3rem] pl-1">Continue With Apple</span>
              </p>
            </Button>
            <button
              className="absolute per-active:bg-white inset-0 h-9 w-full bg-black border border-black -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
              id="shadow-button"
            ></button>
          </div>
        </div> */}

            <div className="text-center">
              <p className=" font-normal text-xs">
                Already using InterviewGOD?
              </p>
              <p className=" font-normal text-xs text-blue-500 underline">
                <Link href="/login"> Sign in to an existing workplace </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;