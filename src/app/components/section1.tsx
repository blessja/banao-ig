import React from "react";
import BG1 from "@/assets/LandingPageBackgrounds2.png";
import Image from "next/image";

const Section1 = () => {
  return (
    <>
      <section
        id="features"
        className="flex flex-col justify-center items-center relative container px-4 md:px-0"
      >
        <Image
          src={BG1}
          alt="background image"
          className=" scale-x-[-1] z-[-1] absolute -top-4 md:-top-20 md:-left-8 min-w-[50rem] md:min-w-[auto] left-[auto]"
        />
        <div className="flex flex-col items-center justify-center gap-3 my-20 max-w-[54rem]">
          <h2 className="text-2xl md:text-[2.5rem] text-center md:leading-[3.25rem] text-slate-800 font-bold">
            Check our World Class Features
          </h2>
          <p className="text-center text-slate-800 text-sm md:text-base font-normal font-inter leading-normal">{`We provide world-class reusable components that help you to 10x your speed`}</p>
        </div>
      </section>
    </>
  );
};

export default Section1;
