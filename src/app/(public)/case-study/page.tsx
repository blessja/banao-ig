"use client";
import Navbar from "@/app/components/navbar";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import group from "@/assets/casestudy/group.svg";
import { ArrowBigLeft, ArrowUp } from "lucide-react";
import Button from "@/components/Button/Button";
import { Send } from "lucide-react";
import Link from "next/link";
import { caseStudies } from "./casestudiesdata";
import { useSearchParams } from "next/navigation";
import Footer from "@/app/components/footer";

// SEO metadata will be handled in layout.tsx or through next/head in useEffect
const pageMetadata = {
  title: "Industry Case Studies - AI Hiring Success Stories | InterviewGod",
  description: "Discover how InterviewGod helped Manufacturing, Pharmaceuticals, Retail, Consulting, Financial Services, Healthcare, Logistics, and Construction industries overcome hiring challenges with AI-driven recruitment solutions.",
  keywords: "case studies, hiring success stories, AI recruitment, manufacturing hiring, pharmaceutical recruitment, retail hiring solutions, consulting recruitment, financial services hiring, healthcare recruitment, logistics hiring, construction hiring",
};

const Case = () => {
  const [currIndex, setCurrIndex] = useState(0);
  const searchParams = useSearchParams();
  const dep = searchParams.get("dep");

  useEffect(() => {
    if (dep) {
      setCurrIndex(Number(dep) - 1);
    }
  }, [dep]);

  // Set document metadata
  useEffect(() => {
    document.title = pageMetadata.title;
    
    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', pageMetadata.description);

    // Update meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', pageMetadata.keywords);

    // Update Open Graph title
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', pageMetadata.title);

    // Update Open Graph description
    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (!ogDescription) {
      ogDescription = document.createElement('meta');
      ogDescription.setAttribute('property', 'og:description');
      document.head.appendChild(ogDescription);
    }
    ogDescription.setAttribute('content', pageMetadata.description);

    // Update Open Graph URL
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', 'https://interviewgod.ai/case-study');

    // Update Open Graph type
    let ogType = document.querySelector('meta[property="og:type"]');
    if (!ogType) {
      ogType = document.createElement('meta');
      ogType.setAttribute('property', 'og:type');
      document.head.appendChild(ogType);
    }
    ogType.setAttribute('content', 'website');

    // Update canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', 'https://interviewgod.ai/case-study');

    // Update Twitter card
    let twitterCard = document.querySelector('meta[name="twitter:card"]');
    if (!twitterCard) {
      twitterCard = document.createElement('meta');
      twitterCard.setAttribute('name', 'twitter:card');
      document.head.appendChild(twitterCard);
    }
    twitterCard.setAttribute('content', 'summary_large_image');

    let twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (!twitterTitle) {
      twitterTitle = document.createElement('meta');
      twitterTitle.setAttribute('name', 'twitter:title');
      document.head.appendChild(twitterTitle);
    }
    twitterTitle.setAttribute('content', pageMetadata.title);

    let twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (!twitterDescription) {
      twitterDescription = document.createElement('meta');
      twitterDescription.setAttribute('name', 'twitter:description');
      document.head.appendChild(twitterDescription);
    }
    twitterDescription.setAttribute('content', pageMetadata.description);
  }, []);
  
  return (
    <div>
      <Navbar />
      <div className="relative w-full z-10 overflow-hidden ">
        <div
          className="absolute -inset-20 opacity-50 left-160 rounded-full blur-3xl z-0 mx-auto my-auto"
          style={{ background: "linear-gradient(135deg, #E4D6F8, #E5EAF7)" }}
        />
        <div className="mt-40 w-[80%] mx-auto relative" id="all-case-studies">
          <div className="flex flex-col gap-6 text-left w-[65%]">
            <h1 className="text-4xl font-bold">Case Studies</h1>
            <p className="text-xl">
              Discover how InterviewGod has helped industries overcome hiring
              bottlenecks, streamline recruitment with AI-driven assessments,
              and achieve measurable impact through smarter, faster, and fairer
              hiring.
            </p>
          </div>

          <div className="flex flex-col gap-6 text-left w-full mt-20" >
            <h1 className="text-xl font-bold">Industires</h1>
            <p className="text-[#818793] flex gap-4 cursor-pointer  items-center w-full overflow-x-scroll scrollbar-hidden ">
              {caseStudies.map((ind, idx) => (
                <span
                  key={idx}
                  onClick={() => setCurrIndex(idx)}
                  className={`whitespace-nowrap pb-[1px] ${
                    idx == currIndex
                      ? "bg-gradient-to-r from-[#2970EA] to-[#1B4AEF] bg-clip-text text-transparent  border-b border-[#2970EA]"
                      : ""
                  }`}
                >
                  {ind.title}
                </span>
              ))}
            </p>
          </div>

          <div className="flex flex-col gap-4 text-left w-full items-center mt-20">
            <h1 className="text-2xl font-bold">
              {caseStudies[currIndex].title}
            </h1>
            <p className="text-xl text-center w-[65%]">
              {caseStudies[currIndex].description}
            </p>
          </div>

          <Image src={group} alt="group" className="w-full mt-10" />

          <div className="flex items-start justify-between gap-6 w-full mt-20">
            <div className="w-1/2 flex flex-col gap-4">
              <h1 className="text-2xl font-bold">Key problems</h1>
              <p className="text-xl">{caseStudies[currIndex].problems}</p>
            </div>
            <div className="w-1/2 flex flex-col gap-4">
              <h1 className="text-2xl font-bold">Tackling these problems</h1>
              <p className="text-xl">{caseStudies[currIndex].solution}</p>
            </div>
          </div>

          <div className="w-1/4 flex flex-col gap-4 mt-20">
            <h1 className="text-2xl font-bold">Want to delve deeper?</h1>
            <p className="text-xl">
              Click the below link to get more details on how InterviewGod
              solved the industry’s problems
            </p>
            <Link
              href={`/case-study/${caseStudies[currIndex].title
                .toLowerCase()
                .replace(/ & /g, "-")
                .replace(/ /g, "-")
                .replace(/,-/g, "")}`}
            >
              <div className="bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] bg-clip-text text-transparent cursor-pointer flex items-center gap-2">
                {" "}
                <span>Case study Link</span>
                <ArrowUp className="rotate-45 text-[#6F0CD3]" />
              </div>
            </Link>
          </div>
        </div>
      </div>
                <Footer/>
    </div>
  );
};

export default Case;