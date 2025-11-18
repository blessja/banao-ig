"use client";
import background from "@/assets/LandingPageBackgrounds2.png";
import Image from "next/image";
import { useState } from "react";
import { CustomSpinner, RippleLoader } from "@/svg";
import Navbar from "@/app/components/navbar";
import Button from "@/components/Button/Button";
import call from "@/assets/call.png";
import msg from "@/assets/msg.png";
import { useRouter } from "next/navigation"; // Import useRouter hook

const Page = () => {
  const [loading, setLoading] = useState(false);
  const router = useRouter(); // Initialize useRouter

  const handleBackToHome = () => {
    router.push("/"); // Redirect to home page
  };

  return (
    <>
      {loading && <RippleLoader />}
      <div className="absolute right-0 top-0 h-lvh -z-20">
        <div className="top-0">
          <Navbar />
        </div>
        <Image
          className="relative h-lvh w-full"
          src={background} // replace with your image path
          alt="Description of the image"
        />
      </div>

      <div className="flex justify-center items-center h-screen">
        <div className="flex flex-col w-full max-w-3xl bg-white rounded-md px-8 pt-4 pb-8 items-center h-fit ">
          <h1 className="text-[#003566] font-bold text-4xl mt-7">Thank You</h1>
          <div className="mt-5 text-left">
            <p className="text-left">
              Thank you for your submission! We appreciate your interest in InterviewGod.
            </p>
          </div>
          <div className="text-left">
            <p className="text-left">
              A member of your team will review your information shortly.
            </p>
          </div>
          <div className="relative z-0 mt-3">
            <div className="relative group inline-block">
              <Button
                disabled={loading}
                onClick={handleBackToHome} // Add onClick to handle redirection
                type="button"
                variant="cubic"
                className="active:left-[0.18rem] active:top-[0.18rem] relative active:bg-[#5F6B7A] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-6 before:rotate-6 before:bg-white before:opacity-30 before:duration-500 hover:before:translate-x-[32rem] mt-9"
              >
                {loading ? (
                  <CustomSpinner />
                ) : (
                  <p className="text-white text-xs font-medium leading-tight font-inter">
                    Back to Home
                  </p>
                )}
              </Button>
              <button
                className="absolute inset-0 h-9 w-full mt-9 bg-white border border-black -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                id="shadow-button"
              ></button>
            </div>
          </div>
          <div className="flex gap-6 mt-8">
            <div className="flex">
              <Image src={call} alt="call" className="h-7 w-7" />
              <p className="ms-2">9876543210</p>
            </div>
            <div className="flex">
              <Image src={msg} alt="call" className="h-7 w-7" />
              <p className="ms-2">contact@interviewgod.ai</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
