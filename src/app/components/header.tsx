import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Img1 from "@/assets/Img1.png";
import companies from "@/assets/companies.png";
import BG1 from "@/assets/LandingPageBackgrounds2.png";
import Button from "@/components/Button/Button";
import {
  CustomSpinner,
  GradientUnderlineIcon,
  GradientUnderlineSmallIcon,
} from "@/svg";
import { useRouter } from "next/navigation";
import { signup } from "@/services/authentication";
import { toast } from "@/components/ui/use-toast";
import { isLoggedIn } from "@/services/checkLoggedIn";
import { validateEmail } from "@/utils/validations";
import ReCAPTCHA from "react-google-recaptcha";
import mute from "@/assets/mute.png";

import unmute from "@/assets/unmute.png";
import circilar_checked_svg from "@/assets/checked_circle.svg";
import HeaderClinets from "./headerclients";
import tick from "@/assets/homepage/tick.svg";

const Header = ({ openWishlist }: { openWishlist: () => void }) => {
  const [isMobile, setIsMobile] = useState(false);
  const pushRouter = useRouter();
  const [email, setEmailState] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [captchaLoader, setCaptchaLoader] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);
  const [invisibleCaptchaToken, setInvisibleCaptchaToken] = useState("");
  const [visibleCaptchaToken, setVisibleCaptchaToken] = useState("");
  const [CaptchaVisible, setCaptchaVisible] = useState<any>("invisible");

  const captchaKeyInvisible = `${process.env.NEXT_PUBLIC_CAPTCHA_KEY_INVISIBLE}`;
  const captchaKeyVisible = `${process.env.NEXT_PUBLIC_CAPTCHA_KEY_VISIBLE}`;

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
    setCaptchaLoader(true);
    const loadRecaptchaScript = () => {
      if (!window.grecaptcha) {
        const script = document.createElement("script");
        script.src = `https://www.google.com/recaptcha/api.js?render=${captchaKeyInvisible}`;
        script.async = true;
        script.onload = () => {
          executeInvisibleCaptcha();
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

    if (email.length == 0) {
      pushRouter.push(`/signup`);
      return;
    }

    if (!invisibleCaptchaToken && !visibleCaptchaToken) {
      setCaptchaVisible("normal");
      setError("Please complete the CAPTCHA");
      return;
    }

    if (validateEmail(email)) {
      setError("");

      POST_Function();
    } else if (email == "") {
      setError("Please Enter Email");
    } else {
      setError("Invalid email address");
    }
  };

  const POST_Function = async () => {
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
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const sectionRef = useRef<HTMLDivElement>(null);
  const [inputValue, setInputValue] = useState("");

  //const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //  setInputValue(e.target.value);
  //
  //};
  function handleChange(e: any) {
    setEmailState(e.target.value);
  }

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (videoRef.current) {
            if (entry.isIntersecting) {
              videoRef.current.play();
            } else {
              videoRef.current.pause();
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);
  return (
    <>
      <section className="flex flex-col justify-center  items-center sm:px-4 md:px-0 my-20 mt-20 relative border-t-2 border-gray-200 pt-10">
        {/* hero text  */}
        <div className="sm:w-[854px] w-full sm:p-4 p-2 mx-auto">
          <h1 className="text-center sm:text-[44px] text-2xl text-[#1A2233] font-semibold sm:leading-[52px] tracking-[-0.02em]">
            The smartest{" "}
            <span
              className=" bg-gradient-to-r from-[rgba(111,12,211,1)] via-[rgba(111,12,211,1)] to-[rgba(57,180,191,1)] 
                  text-transparent [background-clip:text] [-webkit-background-clip:text]"
            >
              AI recruiter
            </span>{" "}
            built <br /> for every business
          </h1>
          <p className="sm:text-xl text-[#737780] font-normal text-center mt-5">
            Hire top talent 10× faster, at a fraction of the cost.
          </p>
          <div className="sm:mt-8 mt-5 mx-auto flex items-cente justify-around sm:px-5 px-2">
            <div className="flex text-sm sm:text-[16px] gap-1 items-center w-fit">
              <Image src={tick} alt="tick" className="w-4 h-4 sm:w-6 sm:h-6" />
              <p>AI Screening</p>
            </div>
            <div className="flex text-sm sm:text-[16px] gap-1 items-center w-fit">
              <Image src={tick} alt="tick" className="w-4 h-4 sm:w-6 sm:h-6"  />
              <p>Resume Parsing</p>
            </div>
            <div className="flex text-sm sm:text-[16px] gap-1 items-center w-fit">
              <Image src={tick} alt="tick"  className="w-4 h-4 sm:w-6 sm:h-6"  />
              <p>Built for scale</p>
            </div>
          </div>
        </div>
        {/* video */}
        <div className="md:mx-20 mt-10 mx-2  ">
          {/* <LiveAIInterview /> */}
          <video
            ref={videoRef}
            className="relative sm:w-[904px] w-full md:w-[revert-layer] md:mt-20"
            style={{
              border: isMobile ? "4px solid #ECEDEF" : "16px solid #ECEDEF",
              borderRadius: "16px",
              maxWidth: "1000px",
            }}
            autoPlay
            loop
            muted={isMuted}
            playsInline
          >
            <source src="/video/landing_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <HeaderClinets />
      </section>
    </>
  );
};

export default Header;

// <div className="flex justify-center mt-10 gap-6">
//   <div className="relative inline-block group w-1/4">
//     {/* Gradient shadow behind the button */}
//     <Button
//         variant="gradient_cubic"
//         className="relative active:bg-[#F8F8F8] py-2.5 active:left-[0.18rem] active:top-[0.18rem] overflow-visible text-sm font-medium font-helvetica-neue leading-tight bg-white bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] text-white border border-purple-700"
//         gradientBGClass="bg-gradient-to-r from-purple-700 to-teal-400"
//     >
//         <span className="absolute inset-0 overflow-hidden">
//         <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
//         </span>
//         Get started for free
//     </Button>
//     <div
//       className="absolute inset-0 h-full w-full bg-gradient-to-r from-purple-700 to-cyan-500 -z-10 rounded-lg blur-md opacity-40 pointer-events-none"
//       aria-hidden="true"
//       tabIndex={-1}
//     ></div>
//   </div>

//   <div className="relative inline-block group w-1/4">
//     {/* Gradient shadow behind the button */}
//     <Button
//         variant="gradient_cubic"
//         className="relative bg-white py-2.5 border border-purple-700 overflow-visible text-sm font-medium font-helvetica-neue leading-tight "
//         gradientBGClass="bg-gradient-to-r from-purple-700 to-teal-400"
//     >
//         Book demo
//     </Button>
//     <div
//       className="absolute inset-0 h-full w-full bg-white bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] text-white border border-purple-700 -z-10 rounded-lg blur-md opacity-40 pointer-events-none"
//       aria-hidden="true"
//       tabIndex={-1}
//     ></div>
//   </div>

// </div>

//  <Image
//           className="absolute  md:-top-32 min-w-[50rem] -top-16 md:min-w-[auto]"
//           src={BG1} // replace with your image path
//           alt="Description of the image"
//         />
// <div className="flex justify-center">
//   <button
//     type="button"
//     className=" cursor-default bg-cool-blue border border-blue-700   font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2  "
//   >
//     <span className="bg-gradient-to-r from-purple-700 to-blue-400 inline-block text-transparent bg-clip-text">
//       {"World's First AI Interview Solution"}
//     </span>
//   </button>
// </div>
// <div className="flex flex-col justify-center overflow-y-visible max-w-[51rem] mt-2">
//   <h2 className="bg-landingpage-gradient inline-block lg:text-[3.5rem] lg:leading-none text-3xl text-transparent bg-clip-text pb-3 font-bold text-center md:text-3xl">
//     Let AI
//     <span className="relative w-0.6">
//       <GradientUnderlineSmallIcon className="absolute -left-16 hidden lg:block" />
//     </span>{" "}
//     take
//     <span className="relative w-0.5">
//       <GradientUnderlineIcon className="absolute left-[calc(100%+1rem)] hidden lg:block" />
//     </span>{" "}
//     Interviews for you.
//   </h2>
//   <p className="text-gray-400 text-center font-normal my-4 text-sm md:text-xl ">
//     Streamline your hiring process with our AI interviews. Conduct
//     seamless interviews without lifting a finger and find the perfect
//     candidates faster.
//   </p>
// </div>
// <form onSubmit={onEmailSubmit}>
//   <div className="flex flex-col md:flex-row items-center mt-[26px] gap-2">
//     {/* Flex container for alignment */}
//     <input
//       type="text"
//       value={email}
//       onChange={handleChange}
//       placeholder="Your Email"
//       className="border h-[48px] bg-white border-gray-300 rounded-lg w-full md:w-80 px-2 bg-transparent my-auto md:my-0"
//     />
//     <div className="relative group inline-block w-full md:w-auto">
//       <Button
//         disabled={loading || captchaLoader}
//         type="submit"
//         variant="cubic"
//         className="relative peer h-[48px] active:bg-[#5F6B7A] py-2.5 md:max-w-56 active:left-[0.18rem]  w-full active:top-[0.18rem] overflow-visible border-white text-sm font-medium font-helvetica-neue leading-tight bg-slate-800 border text-white "
//       >
//         <span className="absolute inset-0 overflow-hidden">
//           <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-50 before:opacity-10 before:duration-500 hover:before:translate-x-160"></span>
//         </span>

//         {loading || captchaLoader ? (
//           <div className="h-[18px] w-[72px] flex justify-center items-center ">
//             <CustomSpinner />
//           </div>
//         ) : (
//           <p className="font-bold font-inter">Get Started for free</p>
//         )}
//       </Button>
//       <button
//         className="absolute inset-0 peer-active:bg-white h-[48px] w-full md:max-w-52 bg-white border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
//         id="shadow-button"
//       ></button>
//     </div>
//   </div>

//   <ReCAPTCHA
//     sitekey={captchaKeyInvisible}
//     onChange={onCaptchaChangeInvisible}
//     size="invisible"
//     className="mb-4"
//   />

//   {CaptchaVisible === "normal" && (
//     <div>
//       <ReCAPTCHA
//         sitekey={captchaKeyVisible}
//         onChange={onCaptchaChangeVisible}
//         className="mb-4"
//       />
//     </div>
//   )}
//   <style jsx global>{`
//     .grecaptcha-badge {
//       visibility: hidden;
//     }
//   `}</style>

//   {error && <p className="text-red-500 text-sm py-1">{error}</p>}
//   <div className="flex space-x-4 items-center justify-center">
//     <div className="flex items-center">
//       <Image
//         width={24}
//         height={24}
//         src={circilar_checked_svg}
//         alt="checked svg"
//       />
//       <span className="ml-2 font-inter text-sm font-normal">
//         No credit card required
//       </span>
//     </div>
//     <div className="flex items-center">
//       <Image
//         width={24}
//         height={24}
//         src={circilar_checked_svg}
//         alt="checked svg"
//       />
//       <span className="ml-2 font-inter text-sm font-normal">
//         One free AI interview
//       </span>
//     </div>
//   </div>
// </form>

{
  /* 
        <div>
          <div className="relative mt-10 mb-20">
            <Image
              className="relative"
              src={companies} // replace with your image path
              alt="Description of the image"
            />
          </div>
        </div> */
}
