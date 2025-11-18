"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import background from "@/assets/LandingPageBackgrounds2.png";
import sign_up_bg from "@/assets/auth/sign_up_bg.svg";
import Button from "@/components/Button/Button";
import SignupLeft from "@/app/components/SignupLeft";

const Page = () => {
  // Specify the state type as string | null
  const [email, setEmail] = useState<string | null>(null);
  const pushRouter = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedEmail = localStorage.getItem("email");
      setEmail(storedEmail);
    }
  }, []);

  return (
    <div className="flex justify-center items-center relative">

      <div className="w-full md:w-1/2 h-screen max-h-[800px] hidden md:block relative bg-gradient-to-b from-[#673EEC] to-[#52B5FC]">
        <Image
          src={sign_up_bg}
          alt="sign_up_pic"
          className="absolute bottom-0 left-0 -z-1"
        /></div>
      <div className="w-full md:w-1/2 h-screen max-h-[800px]"></div>


      <div className="absolute max-w-[1600px] w-full max-h-screen overflow-hidden flex">

        <div className="w-full md:w-1/2 h-screen hidden md:block">
          <SignupLeft />
        </div>

        <div className="relative w-full md:w-1/2 flex items-center justify-center">
          <div className="flex flex-col h-fit z-20 relative items-center my-10 mx-4 sm:mx-auto gap-5 justify-center max-w-md w-full sm:w-[90%] ">
            <div className="w-full flex ">
              <button
                type="button"
                className=" bg-cool-blue border border-blue-700   font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2  "
              >
                <span className="bg-gradient-to-r from-purple-700 to-blue-400 inline-block text-transparent bg-clip-text">
                  {email ? `Confirmed as ${email}` : "Loading..."}
                </span>
              </button>

              <Button
                type="button"
                className=" bg-gray-100 text-gray-400 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2 border border-gray-400"
              >
                <Link href={'/login'}> Change</Link>
              </Button>
            </div>
            <div className="flex flex-col -z-10 w-full bg-white  border md:border-none border-gray-300 rounded-md px-6 md:px-0 pt-2 md:pt-0 pb-8 md:pb-0 items-center h-fit justify-center  max-w-md  mx-4 sm:mx-auto gap-5">
              <form className="flex flex-col  items-center z-10 w-full px-0 rounded-md  ">

                <h3 className="w-full font-bold text-xl sm:text-3xl md:text-4xl lg:text-3xl xl:text-3xl text-nowrap ">
                  Create a workspace
                </h3>

                <div className="w-full">
                  <input
                    type="text"
                    id="base-input"
                    value={""}
                    onChange={() => { }}
                    placeholder="Your workspace name"
                    className="bg-transparent mt-4 border border-gray-400  text-gray-900 text-sm rounded-lg  block w-full p-2.5"
                  />
                </div>
                <div className="relative inline-block group w-full">
                  <Button
                    onClick={(e) => {
                      e.preventDefault();
                      pushRouter.push("createWorkplace");
                    }}
                    type="submit"
                    variant="cubic"
                    className=" relative active:bg-[#5F6B7A] active:left-[0.18rem]  active:top-[0.18rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-105 text-white border w-full py-3.5 my-5 border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-black  "
                  >
                    <p>Continue</p>

                  </Button>
                  <button
                    className="absolute my-5 inset-0 h-9 w-full bg-white border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                    id="shadow-button"
                  ></button>
                </div>
              </form>
            </div>

            <div className="bg-white px-2 w-full border md:border-none -z-10 pt-4 md:pt-0 pb-5 md:pb-0 border-gray-300 rounded-md  flex flex-col justify-center items-start text-current gap-3 ">
              <h4 className="font-semibold text-gray-500">
                Is your team already on InterviewGod?
              </h4>
              <p className="text-xs text-start font-medium  text-gray-500">
                We couldn’t find any existing workspaces for email address
                {` ${email || "Loading..."}`}
              </p>
              <div className="w-full relative inline-block group">
                <Button
                  variant="cubic"
                  onClick={(e) => {
                    e.preventDefault();
                    pushRouter.push("/login");
                  }}
                  className="relative peer active:bg-[#F8F8F8] py-3.5 w-full active:left-[0.18rem]  active:top-[0.18rem] overflow-visible border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white border text-slate-800 "
                >
                  <span className="absolute inset-0 overflow-hidden">
                    <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                  </span>
                  Try different email
                </Button>
                <button
                  className="absolute inset-0 peer-active:bg-white h-9 w-full bg-black border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                  id="shadow-button"
                ></button>
              </div>
            </div>
          </div>
        </div>

      </div>


    </div>
  );
};

export default Page;

