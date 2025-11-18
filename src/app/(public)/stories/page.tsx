"use client";
import Image from "next/image";
import main_img from "@/assets/stories/main_img.png";
import fairmatic_logo from "@/assets/stories/fairmatic_logo.png";
import privado_logo from "@/assets/stories/privado_logo.png";
import CompanyCards from "./[company]/components/CompanyCards";
import { title } from "process";
import Link from "next/link";
import Head from "next/head";
import { useEffect } from "react";

const Page = () => {
  const storiesCards = [
    {
      company: "fairmatic",
      img: fairmatic_logo,
      title:
        "Fairmatic scales hiring with AI, filling specialized roles 50% faster",
      desription:
        "InterviewGod enabled Fairmatic to recruit top talent with a process as forward-thinking as their approach to commercial auto insurance. By ensuring unbiased, scalable, and efficient hiring, InterviewGod helped Fairmatic build a high-performing team to drive its mission of making roads safer.",
    },
    {
      company: "privado",
      img: privado_logo,
      title:
        "Privado accelerates recruitment, doubling hiring efficiency for niche tech roles",
      desription:
        "InterviewGod enabled Fairmatic to recruit top talent with a process as forward-thinking as their approach to commercial auto insurance. By ensuring unbiased, scalable, and efficient hiring, InterviewGod helped Fairmatic build a high-performing team to drive its mission of making roads safer.",
    },
    {
      company: "privado",
      img: privado_logo,
      title:
        "Fairmatic scales hiring with AI, filling specialized roles 50% faster",
      desription:
        "InterviewGod enabled Fairmatic to recruit top talent with a process as forward-thinking as their approach to commercial auto insurance. By ensuring unbiased, scalable, and efficient hiring, InterviewGod helped Fairmatic build a high-performing team to drive its mission of making roads safer.",
    },
    {
      company: "fairmatic",
      img: fairmatic_logo,
      title:
        "Fairmatic scales hiring with AI, filling specialized roles 50% faster",
      desription:
        "InterviewGod enabled Fairmatic to recruit top talent with a process as forward-thinking as their approach to commercial auto insurance. By ensuring unbiased, scalable, and efficient hiring, InterviewGod helped Fairmatic build a high-performing team to drive its mission of making roads safer.",
    },
    {
      company: "privado",
      img: privado_logo,
      title:
        "Privado accelerates recruitment, doubling hiring efficiency for niche tech roles",
      desription:
        "InterviewGod enabled Fairmatic to recruit top talent with a process as forward-thinking as their approach to commercial auto insurance. By ensuring unbiased, scalable, and efficient hiring, InterviewGod helped Fairmatic build a high-performing team to drive its mission of making roads safer.",
    },
    {
      company: "privado",
      img: privado_logo,
      title:
        "Fairmatic scales hiring with AI, filling specialized roles 50% faster",
      desription:
        "InterviewGod enabled Fairmatic to recruit top talent with a process as forward-thinking as their approach to commercial auto insurance. By ensuring unbiased, scalable, and efficient hiring, InterviewGod helped Fairmatic build a high-performing team to drive its mission of making roads safer.",
    },
  ];

  useEffect(() => {
    document.title = "InterviewGod - Success Stories | AI Case Studies";

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "See how businesses transformed their recruitment with InterviewGod. Our AI-powered platform ensures bias-free, efficient hiring decisions."
      );
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content =
        "See how businesses transformed their recruitment with InterviewGod. Our AI-powered platform ensures bias-free, efficient hiring decisions.";
      document.head.appendChild(meta);
    }

    // Update OG title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute(
        "content",
        "InterviewGod - Success Stories | AI Case Studies"
      );
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:title");
      meta.content = "InterviewGod - Success Stories | AI Case Studies";
      document.head.appendChild(meta);
    }

    // Update OG description
    const ogDescription = document.querySelector(
      'meta[property="og:description"]'
    );
    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        "See how businesses transformed their recruitment with InterviewGod. Our AI-powered platform ensures bias-free, efficient hiring decisions."
      );
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:description");
      meta.content =
        "See how businesses transformed their recruitment with InterviewGod. Our AI-powered platform ensures bias-free, efficient hiring decisions.";
      document.head.appendChild(meta);
    }
  }, []);
  return (
    <>
      <div className=" h-fit">
        <Image
          className="w-[100%]"
          src={main_img}
          alt="Description of the image"
        />
      </div>
      <div className="w-full h-fit  font-Inter flex flex-col items-center">
        <div className="w-full h-fit p-8 px-20 flex flex-col items-center gap-10">
          <p className="font-[900] w-full text-left italic text-[40px] text-[#152137]">
            Success stories
          </p>

          <div className="flex flex-wrap gap-[22px] w-fit  justify-center ">
            <CompanyCards isSidebar={false} />
          </div>
        </div>
      </div>
    </>
  );
};
export default Page;
