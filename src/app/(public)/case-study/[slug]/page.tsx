"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { caseStudies } from "../casestudiesdata";
import HRNavbar from "@/components/Navbar/HRNavbar";
import Navbar from "@/app/components/navbar";
import { useSelector } from "react-redux";
import { MainState } from "@/store/store";
import { RippleLoader } from "@/svg";

interface CaseStudy {
  title: string;
  description: string;
  problems: string;
  solution: string;
  pdf: string; // path like "/pdfs/myfile.pdf"
}

interface CaseStudyPdfPageProps {
  params: {
    slug: string;
  };
}

export default function CaseStudyPdfPage({ params }: CaseStudyPdfPageProps) {
  const { slug } = params;
  const [caseStudy, setCaseStudy] = useState<CaseStudy | null>(null);
  const [loading, setLoading] = useState(false);
  const { checkLoggedIn } = useSelector((state: MainState) => state.authSlice);

  useEffect(() => {
    if (slug) {
      const foundCaseStudy = caseStudies.find(
        (cs: CaseStudy) =>
          cs.title
            .toLowerCase()
            .replace(/ & /g, "-")
            .replace(/ /g, "-")
            .replace(/,-/g, "") === slug
      );
      setCaseStudy(foundCaseStudy || null);
    }
  }, [slug]);

  if (!caseStudy) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 text-center">
          Case Study Not Found
        </h1>
        <p className="text-sm sm:text-base text-gray-600 mb-8 text-center">
          We couldn&apos;t find the case study you were looking for.
        </p>
        <Link
          href="/"
          className="px-4 sm:px-6 py-2 bg-blue-600 text-white text-sm sm:text-base rounded-md hover:bg-blue-700 transition"
        >
          Go Back to Home
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mt-10">{checkLoggedIn ? <HRNavbar /> : <Navbar />}</div>
      <div className="relative flex flex-col w-full px-4 sm:px-6 md:px-8 lg:px-[4.5rem] py-4 sm:py-6 md:py-8 gap-4 sm:gap-6 2xl:px-[calc(50vw-720px+4.5rem)] bg-white">
        {loading && <RippleLoader />}

        <div className="flex justify-between items-center">
          <p className="text-slate-800 text-xl sm:text-2xl md:text-[1.75rem] font-bold font-inter leading-tight sm:leading-loose mt-4 sm:mt-6 md:mt-10">
            {caseStudy.title} Docs
          </p>
        </div>

        <div className="w-full overflow-hidden bg-white rounded-lg">
          <iframe
            src={`${caseStudy.pdf}#toolbar=0&navpanes=0&scrollbar=1&view=FitH&zoom=25`}
            className="w-full h-[60vh] sm:h-[70vh] md:h-[calc(100vh-200px)] border-0 bg-white"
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
}