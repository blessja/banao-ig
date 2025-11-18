// pages/dashboard.js or dashboard.tsx
"use client"; // Ensures this component is client-side
import Navbar from "@/app/components/navbar";
import Button from "@/components/Button/Button";
import HRNavbar from "@/components/Navbar/HRNavbar";
import { MainState } from "@/store/store";
import { RippleLoader } from "@/svg";
import Link from "next/link";
import { useState } from "react";
import { useSelector } from "react-redux";

const Page: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const { checkLoggedIn } = useSelector((state: MainState) => state.authSlice);


  return (
    <>
      <div className="top-0">{checkLoggedIn ? <HRNavbar /> : <Navbar />}</div>
      <div className="relative flex flex-col w-full px-[4.5rem] py-8 gap-6 2xl:px-[calc(50vw-720px+4.5rem)] overflow-hidden">
        {loading && <RippleLoader />}

        <div className="flex justify-between items-center mt-10">
          <p className="text-slate-800 text-[1.75rem] font-bold font-inter leading-loose">
            Help Docs
          </p>
        </div>

        <div className="w-full overflow-hidden">
          <iframe
            src="https://docs.google.com/document/d/1NUp1a5sT1F-zschAK6FyDKRzSTzSe7je91_CYln_EvI/preview"
            className="w-full h-[calc(100vh-180px)] border-0"
            style={{
              maxWidth: "100%",
              overflow: "hidden",
            }}
            scrolling="auto"
          ></iframe>
        </div>
      </div>
    </>
  );
};

export default Page;
