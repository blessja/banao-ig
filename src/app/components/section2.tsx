"use client";

import React, { useEffect } from "react";
import VanillaTilt from "vanilla-tilt";
import Image from "next/image";
import img1 from "@/assets/assessment-sections.png";
import img2 from "@/assets/sample-interview.png";
import img3 from "@/assets/candidate-report.png";
import img4 from "@/assets/anti-cheat.png";
import img5 from "@/assets/multi-round.png";
import { useRouter } from "next/navigation";

const Section2 = () => {
  const router = useRouter();
  useEffect(() => {
    document.querySelectorAll(".card-for-tilt").forEach((elem) => {
      return VanillaTilt.init(elem as HTMLElement, {
        max: 2,
        speed: 400,
        glare: false,
      });
    });
  }, []);
  return (
    <div className="px-4 md:px-20 flex justify-center container">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* section 1 */}
        <div
          onClick={() => {
            router.push("/services/candidate-assessments");
          }}
          className="card-for-tilt  col-span-1 overflow-clip relative min-h-[22.5rem] md:min-h-[42.5rem] flex flex-col gap-1 md:gap-3 bg-gradient-to-t from-violet-600 to-blue-400 rounded-3xl border border-gray-200 hover:cursor-pointer"
        >
          <div className="flex flex-col gap-1 md:gap-3 px-4 py-5 md:px-8 md:py-10">
            <h3 className="text-white text-sm md:text-2xl font-bold font-inter leading-loose">
              Candidate Assessments
            </h3>
            <p className="text-white text-[0.65rem] md:text-xl font-normal font-inter md:leading-7">
              Send tailored assessments to candidates, create and distribute
              custom assessments to evaluate candidate skills effectively.
            </p>
          </div>
          <Image
            src={img1}
            alt="assessment sections interview god"
            className="md:min-h-[28rem] object-cover object-left right-0 -bottom-5 md:bottom-0 left-4 md:left-8 relative md:absolute"
          />
        </div>
        {/* section 2 */}
        <div
          onClick={() => {
            router.push("/services/ai-interviewing");
          }}
          className="card-for-tilt col-span-1 overflow-clip relative min-h-[22.5rem] md:min-h-[42.5rem] flex flex-col gap-1 md:gap-3 bg-gradient-to-t to-violet-600 from-blue-400 rounded-3xl border border-gray-200 hover:cursor-pointer"
        >
          <div className="flex flex-col gap-1 md:gap-3 px-4 py-5 md:px-8 md:py-10">
            <p className="text-white text-sm md:text-2xl font-bold font-inter leading-loose">
              AI Interviewing
            </p>
            <p className="text-white text-[0.65rem] md:text-xl font-normal font-inter md:leading-7">
              AI-conducted interviews, let AI handle interviews, asking relevant
              questions on your company’s behalf.
            </p>
          </div>
          <Image
            src={img2}
            alt="sample interview sections interview god"
            className="min-h-[15rem] md:min-h-[27.25rem] object-cover object-left right-0 bottom-0 left-4 relative md:bottom-8 md:absolute md:left-8"
          />
        </div>
        {/* section 3 */}
        <div
          onClick={() => {
            router.push("/services/results-overview");
          }}
          className="card-for-tilt col-span-1 md:col-span-2 overflow-clip relative flex flex-col ap-1 md:gap-3 px-4 py-5 md:px-8 md:py-10 bg-gradient-to-b from-fuchsia-400 via-pink-400 to-orange-300 rounded-3xl border border-gray-200 hover:cursor-pointer"
        >
          <p className="text-white text-sm md:text-2xl font-bold font-inter leading-loose">
            Results Overview
          </p>
          <p className="text-white text-[0.65rem] md:text-xl font-normal font-inter md:leading-7">
            View detailed candidate results and access comprehensive reports to
            analyze candidate performance at a glance.
          </p>
          <Image
            src={img3}
            alt="sample interview sections interview god"
            className="w-full object-center relative mt-16"
          />
        </div>
        {/* section 4 */}
        <div
          onClick={() => {
            router.push("/services/cheating-detection");
          }}
          className="card-for-tilt col-span-1 overflow-clip relative flex flex-col ap-1 md:gap-3 px-4 py-5 md:px-8 md:py-10 bg-gradient-to-t from-violet-600 to-blue-400 rounded-3xl border border-gray-200 hover:cursor-pointer"
        >
          <p className="text-white text-sm md:text-2xl font-bold font-inter leading-loose">
            Cheating Detection
          </p>
          <p className="text-white text-[0.65rem] md:text-xl font-normal font-inter md:leading-7">
            Advanced cheating prevention utilizes sophisticated tools to ensure
            the integrity of both assessments and interviews.
          </p>
          <Image
            src={img4}
            alt="anti cheat sections interview god"
            className="w-full object-center relative mt-12"
          />
        </div>
        {/* section 5 */}
        <div
          onClick={() => {
            router.push("/services/multi-round-evaluation");
          }}
          className="card-for-tilt col-span-1 overflow-clip relative md:min-h-[42.5rem] flex flex-col gap-1 md:gap-3 bg-gradient-to-t to-violet-600 from-blue-400 rounded-3xl border border-gray-200 hover:cursor-pointer"
        >
          <div className="flex flex-col gap-1 md:gap-3 px-4 py-5 md:px-8 md:py-10">
            <p className="text-white text-sm md:text-2xl font-bold font-inter leading-loose">
              Multi-Round Evaluation
            </p>
            <p className="text-white text-[0.65rem] md:text-xl font-normal font-inter md:leading-7">
              Flexible round creation. Create multiple rounds, such as
              &apos;easy&apos; and &apos;hard&apos;, to refine your hiring
              process systematically.
            </p>
          </div>
          <div className="relative md:h-[27.25rem] aspect-[331.15/258.09]">
            <Image src={img5} alt="multi round sections interview god" fill />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section2;
