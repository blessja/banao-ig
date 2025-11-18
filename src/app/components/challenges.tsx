import Image from "next/image";
import React from "react";
import target from "@/assets/homepage/target.svg";
import meter from "@/assets/homepage/meter.svg";
import handshake from "@/assets/homepage/handshake.svg";
import eye from "@/assets/homepage/eye.svg";
import screening from "@/assets/homepage/screening.png";
import impact from "@/assets/homepage/impact.png";
import meye from "@/assets/homepage/mobile-eye.png";
import mtriangles from "@/assets/homepage/mobile-triangles.png";
import mbars from "@/assets/homepage/mobile-bars.png"

const NewSection2 = () => {
  return (
    <div className="flex sm:flex-row flex-col items-center justify-between  sm:mt-40 mt-10  sm:m-10 px-3 sm:px-0 sm:h-[617px] ">
      {/* left component  */}
      <div className="sm:w-1/2 w-full flex flex-col gap-4 mb-5 sm:mb-0 ">
        <h1 className="font-semibold text-3xl text-[rgba(26, 34, 51, 1)]">
          Turning challenges into <br /> Results
        </h1>
        <p className="font-normal sm:text-[20px] sm:max-w-[70%] w-full ">
          From faster screening to cheating prevention and measurable client
          impact, our platform transforms hiring challenges into tangible
          results. We help you hire with speed, integrity, and confidence.
        </p>
      </div>
      {/* right component */}
      <div className="sm:min-w-[750px] sm:w-1/2 w-full flex flex-col gap-4  ">
        <div className="sm:bg-[#D9BCFF] bg-[#b98cf0] bg-opacity-30 py-4 px-5 rounded-lg w-full flex flex-col gap-2 sm:h-[234px]  relative overflow-hidden">
          <div className="sm:w-[420px] w-full flex flex-col gap-2 ">
            <h1 className=" text-xl leading-7 sm:text-3xl">Cheating Detection</h1>
            <p className="sm:text-base text-sm">
              Ensure fairness with AI-driven monitoring that detects suspicious
              activity and prevents cheating, so every assessment remains secure
              and reliable.
            </p>
            <p className="flex gap-2 font-medium items-center mt-6">
              <Image src={target} alt="img" />
              <span className="text-[12px] font-medium leading-3 sm:text-base">Accuracy and Quality</span>
            </p>

            {/* image  */}
            <div className="absolute -z-10 bottom-0 right-0 sm:hidden block">
              <Image src={meye} alt="eye pic" />
            </div>
            <div className="absolute top-0 right-0 hidden sm:block">
              <Image src={eye} alt="eye pic" />
            </div>
          </div>
        </div>

        <div className="flex sm:flex-row flex-col gap-4  w-full sm:h-[367px]">
          <div className=" py-4 px-5 z-10 bg-red-200 sm:w-[55%] w-full rounded-lg h-full flex flex-col gap-2 relative overflow-hidden">
              <Image
              src={mtriangles}
              alt="screening image squares"
              fill
              className="absolute bottom-0 right-0 -z-10 sm:hidden block "
            />
            <Image
              src={screening}
              alt="screening image squares"
              fill
              className="absolute top-0 left-0 -z-10 object-cover hidden sm:block"
            />
            <h1 className=" text-xl leading-7 sm:text-3xl ">Faster Screening</h1>
            <p className="sm:text-base text-sm ">
              Accelerate hiring with AI-powered screening that shortlists
              qualified candidates in minutes, helping you focus on the best
              talent sooner.
            </p>
            <p className="flex gap-2 font-medium items-center mt-6">
              <Image src={meter} alt="img" />
              <span className="text-[12px] font-medium leading-3 sm:text-base">Speed And Efficiency Gains</span>
            </p>
          </div>
          <div className="py-4 px-5  h-full rounded-lg sm:w-[45%] w-full flex flex-col gap-2 z-10 bg-[#DBF1FF] relative overflow-hidden">
             <Image
              src={mbars}
              alt="screening image squares"
              fill
              className="absolute bottom-0 right-0 -z-10 sm:hidden block "
            />
            <Image
              src={impact}
              alt="screening image squares"
              fill
              className="absolute bottom-0 right-0 -z-10 hidden sm:block "
            />
            <h1 className=" text-xl leading-7 sm:text-3xl">Measurable impact</h1>
            <p className="sm:text-base text-sm">
              Deliver real results, save time, improve hiring accuracy and
              create stronger teams that drive measurable client success.
            </p>
            <p className="flex gap-2 font-medium items-center mt-6">
              <Image src={handshake} alt="img" />
              <span className="text-[12px] font-medium leading-3 sm:text-base">Reliability and Trust</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewSection2;
