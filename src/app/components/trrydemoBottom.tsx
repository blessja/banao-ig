import Image from "next/image";
import React from "react";
import robo from "@/assets/homepage/robo.svg";

const NewComponent6 = () => {
  return (
    <div
      className="flex flex-col sm:flex-row sm:w-[1014px] w-[370px] sm:h-[377px] h-[470px] mx-auto   rounded-xl overflow-hidden bg-gradient-to-r from-[#d5daef] via-[#e6e8f5] to-[#e8eaf6]
"
    >
      {/* Left Image */}
      <div className="sm:w-[55%] w-full flex items-end sm:pb-10 sm:p-0 p-5">
        <Image src={robo} alt="robot illustration" className="w-full h-auto" />
      </div>

      {/* Right Content */}
      <div className="sm:w-[45%] w-full flex flex-col justify-between items-end sm:text-right text-left pr-10 sm:py-8">
        <div className="flex flex-col gap-4">
          <h1 className="sm:text-4xl text-3xl font-semibold leading-[52px] tracking-[-0.02em] text-gray-900">
            Transform your hiring <br /> Process
          </h1>
          <p className="text-gray-600 text-base leading-relaxed">
            Experience how our platform simplifies <br /> hiring with a
            personalized demo <br /> tailored to your needs.
          </p>
        </div>

        <button
          onClick={
            () => window.open(`${window.location.href}book-a-demo`, "_blank")
          }
          className="px-6 py-2 rounded-lg mt-5 sm:mt-0 text-white font-medium bg-gradient-to-r from-[#6F0CD3] via-[#6F0CD3] to-[#39B4BF] hover:opacity-90 transition"
        >
          Try demo
        </button>
      </div>
    </div>
  );
};

export default NewComponent6;
