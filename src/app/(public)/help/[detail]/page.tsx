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
    if (detail == "onboarding") {
      return "https://docs.google.com/document/d/1NUp1a5sT1F-zschAK6FyDKRzSTzSe7je91_CYln_EvI/preview";
    }
    if (detail == "create_hiring_group") {
      return "https://docs.google.com/document/d/1Zk44EvPI_VBMqJ7ZF7mnsrxmYfBLmDU5IaUyotd1e3k/preview";
    }
    if (detail == "create_interview") {
      return "https://docs.google.com/document/d/1hzuUmovkUSG1uqXkOdCCYRz5pTrsmP_Kawgw5gT8Mdk/preview";
    }
    if (detail == "create_assessment") {
      return "https://docs.google.com/document/d/1fVxdol2Ls92iDBzRT1YP5yGgzXKNC5No1HjgLJ-AXSA/preview";
    }
    if (detail == "check_result") {
      return "https://docs.google.com/document/d/19j4vaT6HgMdyeO8CiOLGhiwq8iVN-B1D2pXGIeMiPUY/preview";
    }
    if(detail == "linkedin_integration"){
      return "https://docs.google.com/document/d/13wzR3_Upjw7GSckEk7DLOv-8xwCBZ6h2LhsvJgyOIR8/preview"
    }
    if(detail == "naukri_integration") {
      return "https://docs.google.com/document/d/1RWHgnZmR98hKJSqb4KUca0l6zzDMrkXbSLywvDxDikg/preview"
    }
  }

return (
    <>
      <div className="top-0">{checkLoggedIn ? <HRNavbar /> : <Navbar />}</div>
      <div className="relative flex flex-col w-full px-[4.5rem] py-8 gap-6 2xl:px-[calc(50vw-720px+4.5rem)] overflow-hidden">
        {loading && <RippleLoader />}

        <div className="flex justify-between items-center">
          <p className="text-slate-800 text-[1.75rem] font-bold font-inter leading-loose mt-10">
            Help Docs
          </p>
        </div>

        <div className="w-full overflow-hidden">
          <iframe
            src={getDocUrl()}
            className="w-full h-[calc(100vh-200px)] border-0"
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
