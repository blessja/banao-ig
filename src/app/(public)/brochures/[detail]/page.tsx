// pages/dashboard.js or dashboard.tsx
"use client"; // Ensures this component is client-side
import Navbar from "@/app/components/navbar";
import Button from "@/components/Button/Button";
import HRNavbar from "@/components/Navbar/HRNavbar";
import { MainState } from "@/store/store";
import { RippleLoader } from "@/svg";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useSelector } from "react-redux";

interface pageProps {
  params: {
    detail: string;
  };
}

const Page: React.FC<pageProps> = () => {
  const { detail } = useParams();
  const [loading, setLoading] = useState(false);
  const { checkLoggedIn } = useSelector((state: MainState) => state.authSlice);

  const getDocUrl = () => {
    if (detail == "hiring_reimagined") {
      return "/pdfs/hiring_reimagined.pdf";
    }
  };

  return (
    <>
      <div className="top-0">{checkLoggedIn ? <HRNavbar /> : <Navbar />}</div>
      <div className="relative flex flex-col w-full px-[4.5rem] py-8 gap-6 2xl:px-[calc(50vw-720px+4.5rem)] overflow-hidden">
        {loading && <RippleLoader />}

        <div className="flex justify-between items-center">
          <p className="text-slate-800 text-[1.75rem] font-bold font-inter leading-loose mt-10">
            brochures
          </p>
        </div>

        <div className="w-full bg-blue-50 overflow-hidden">
          <iframe
            src={`${getDocUrl()}#toolbar=0&navpanes=0&scrollbar=1&view=FitH&zoom=25`}
            className="w-[60%] mx-auto h-[calc(100vh-200px)] border-0 bg-white "
            style={{
              maxWidth: "100%",
              overflow: "hidden",
              backgroundColor: "white",
            }}
            scrolling="auto"
          ></iframe>
        </div>
      </div>
    </>
  );
};

export default Page;
