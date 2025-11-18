import Image from "next/image";
import { FC, useEffect, useState } from "react";
import { CustomSpinner } from "@/svg";
import Button from "@/components/Button/Button";
import feature_img from "@/assets/services/images/feature_img.svg";
import checkIcon from "@/assets/stack/icons/check.svg";
import GradientTextComponent from "@/components/Text/GradientText";
import ReCAPTCHA from "react-google-recaptcha";
import { validateEmail } from "@/utils/validations";
import { useRouter } from "next/navigation";
import { signup } from "@/services/authentication";

interface pageProps {
  title: String;
  sub_heading: String;
}

const Page: FC<pageProps> = ({ title, sub_heading }) => {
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

  function handleChange(e: any) {
    setEmailState(e.target.value);
  }

  return (
    <div className="w-full h-[257.36px] flex justify-center  font-inter">
      <div className="max-w-[647px] text-center mt-[212px] flex flex-col items-center">
        <div>
          <h1 className="w-full tracking-[-2%] inline-block text-[56px] font-bold">
            <GradientTextComponent text={title} />
          </h1>
          <p className="text-[20px] text-[#ABAFB7] relative">{sub_heading}</p>
        </div>

        <div className="flex flex-col">
          <form onSubmit={onEmailSubmit}>
            <div className="flex items-center gap-4 mt-10">
              <input
                type="email"
                value={email}
                onChange={handleChange}
                placeholder="Your Email"
                className="w-[337.65px] h-auto py-[11px] pl-[15.89px] pr-[15.89px] border border-[#E1E2E5] rounded-[7.94px] text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6F0CD3]"
              />
              <div className="relative group inline-block w-[226px]">
                <Button
                  disabled={loading || captchaLoader}
                  type="submit"
                  variant="cubic"
                  className="relative peer h-[48px] active:bg-[#5F6B7A] py-2.5 md:max-w-56 active:left-[0.18rem]  w-full active:top-[0.18rem] overflow-visible border-white text-sm font-medium font-helvetica-neue leading-tight bg-slate-800 border text-white "
                >
                  <span className="absolute inset-0 overflow-hidden">
                    <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-50 before:opacity-10 before:duration-500 hover:before:translate-x-160"></span>
                  </span>

                  {loading || captchaLoader ? (
                    <div className="h-[18px] w-[72px] flex justify-center items-center ">
                      <CustomSpinner />
                    </div>
                  ) : (
                    <p className="font-bold font-inter">Get Started for free</p>
                  )}
                </Button>
                <button
                  className="absolute inset-0 peer-active:bg-white h-[48px] w-full md:max-w-56 bg-white border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                  id="shadow-button"
                ></button>
              </div>

              <ReCAPTCHA
                sitekey={captchaKeyInvisible}
                onChange={onCaptchaChangeInvisible}
                size="invisible"
                className="mb-4"
              />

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
              {error && <p className="text-red-500 text-sm py-1">{error}</p>}
            </div>
            <div className="flex gap-2 mt-2">
              <div className="flex items-center">
                <Image
                  src={checkIcon}
                  alt="check"
                  width={21.76}
                  height={21.76}
                />
                <span className="text-xs font-normal ml-1">
                  No credit card required
                </span>
              </div>
              <div className="flex items-center">
                <Image
                  src={checkIcon}
                  alt="check"
                  width={21.76}
                  height={21.76}
                />
                <span className="text-xs font-normal ml-1">
                  One free ai interview
                </span>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Page;
