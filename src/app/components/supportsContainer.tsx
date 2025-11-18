import Link from "next/link";
import React from "react";

const supportContainer = () => {
  return (
    <>
      <div id="stack" />
      <div className="max-w-200 mx-auto">
        <div className="my-14 mx-4 md:my-40 md:mx-20 flex flex-col justify-center   border  border-blue-500 py-16 px-2 md:p-10 rounded-2xl bg-white  items-center gap-3 md:gap-8 ">
          <h2 className="text-2xl text-slate-800 md:text-5xl font-semibold text-center">
            Supported Stacks{" "}
          </h2>
          <p className="text-slate-800 text-sm font-normal text-center font-inter leading-snug">
            We currently cover the most advanced talents in the industry, and
            we&apos;re quickly developing support for more.
          </p>

          <div className="flex flex-col mt-11 md:mt-0 gap-6 md:flex-row items-center justify-around md:gap-4 flex-wrap ">
          <Link href={"/stack/backend"}>
            <button
              type="button"
              className="cursor-pointer text-white border text-nowrap border-blue-400 bg-cool-blue  font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2"
            >
              <span className="bg-gradient-to-r from-purple-700 to-blue-400 inline-block text-transparent bg-clip-text">
              
                Back-end development
               
              </span>
            </button>
            </Link>
            <Link href={"/stack/business-development"}>
            <button
              type="button"
              className="cursor-pointer text-white border text-nowrap border-blue-400 bg-cool-blue  font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2"
            >
              <span className="bg-gradient-to-r from-purple-700 to-blue-400 inline-block text-transparent bg-clip-text">
                Business development
              </span>
            </button>
            </Link>
            <Link href={"/stack/front-end-development"}>
            <button
              type="button"
              className="cursor-pointer text-white border text-nowrap bg-cool-blue border-blue-400 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2"
            >
              <span className="bg-gradient-to-r from-purple-700 to-blue-400 inline-block text-transparent bg-clip-text">
                Front-end development
              </span>
            </button>
            </Link>
            <Link href={"/stack/python"}>
            <button
              type="button"
              className="cursor-pointer text-white text-nowrap border border-blue-400 bg-cool-blue  font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2"
            >
              <span className="bg-gradient-to-r from-purple-700 to-blue-400 inline-block text-transparent bg-clip-text">
                Python
              </span>
            </button>
            </Link>
            <Link href={"/stack/react-js"}>
            <button
              type="button"
              className=" cursor-pointer bg-cool-blue text-white border text-nowrap border-blue-400 bg-blue-700   font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2"
            >
              <span className="bg-gradient-to-r from-purple-700 to-blue-400 inline-block text-transparent bg-clip-text">
                React JS
              </span>
            </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default supportContainer;
