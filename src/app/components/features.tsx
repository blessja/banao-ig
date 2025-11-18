import React from "react";
import BorderCards from "../../components/bordercards";
import FeatureCard from "../../components/featurecards";
import user from "@/assets/homepage/user.svg";
import hiring from "@/assets/homepage/hiring.svg";
import tab from "@/assets/homepage/tab.svg";
import mobile from "@/assets/homepage/mobile.svg";
import skills from "@/assets/homepage/skills.svg";
import imagesBg from "@/assets/homepage/section3bg.png";
import mobileBg from "@/assets/homepage/mobile-feature-bg.png"
import aiBuilder from "@/assets/homepage/aiBuilder.svg";
import Image from "next/image";

export const topRow = [
  { image: "assessment", label: "Assessment" },
  { image: "screening", label: "Screening" },
  { image: "skills", label: "Skills" },
  { image: "interviews", label: "Interviews" },
  { image: "reports", label: "Reports" },
  { image: "workspace", label: "Workspace" },
  { image: "cvParser", label: "CV Parser" },
  { image: "linkSharing", label: "Link Sharing" },
];

export const bottomRow = [
  { image: "tabChange", label: "Tab Change" },
  { image: "lockedMode", label: "Locked Mode" },
  { image: "dashboard", label: "Dashboard" },
  { image: "alerts", label: "Alerts" },
  { image: "forms", label: "Forms" },
  { image: "timeTracking", label: "Time Tracking" },
  { image: "multilingual", label: "Multilingual" },
  { image: "notification", label: "Notification" },
];

export const leftColumn = [
  { image: "linkSharing", label: "Link Sharing" },
  { image: "lockdown", label: "Lockdown" },
  { image: "unlimited", label: "Unlimited" },
  { image: "branding", label: "Branding" },
];

export const rightColumn = [
  { image: "scoring", label: "Scoring" },
  { image: "tags", label: "Tags" },
  { image: "support", label: "Support" },
  { image: "emailAlerts", label: "Email Alerts" },
];

export const mainFeatures = [
  {
    title: "AI Resume Screening",
    description: "AI that instantly spots the right resumes.",
    // You can add more specific data for each card here
  },
  {
    title: "Real-Time Proctoring",
    description: "Smart monitoring for fairness.",
  },
  {
    title: "AI Interview Builder",
    description: "AI-curated interviews for every candidate.",
  },
];

export const secondaryFeatures = [
  {
    title: "Skill-wise reports",
    description: "Skill-based performance insights.",
  },
  {
    title: "Multi Round Hiring",
    description: "Streamlined management for every round.",
  },
  {
    title: "Coding Round",
    description: "Assess technical skills with coding tasks",
  },
];

const AiResumeScreeningContent = () => (
 <div className="w-full flex items-center justify-center h-full relative">
  <div>
    <Image
      src={mobile}
      alt="mobile"
      className="absolute bottom-0 left-1/2 -translate-x-1/2"
    />
  </div>
</div>
);
const RealTimeProctoringContent = () => (
  <div className="w-full flex items-center justify-center h-full relative">
    <Image src={user} alt="mobile" className="absolute bottom-0 " />
  </div>
);
const AiInterviewBuilderContent = () => (
  <div className=" flex items-center justify-center h-full border border-blue-400 w-[70%] py-2 rounded-xl mx-auto border-b-transparent top-7 relative">
    <Image src={aiBuilder} alt="mobile" className="absolute top-[10px]  " />
  </div>
);
const SkillWiseReportsContent = () => (
  <div className="w-full flex items-center justify-center h-full relative">
    <Image src={skills} alt="mobile" className="absolute bottom-10 " />
  </div>
);
const MultiRoundHiringContent = () => (
  <div className="w-full flex items-center justify-center h-full relative">
    <Image src={hiring} alt="mobile" className="absolute bottom-10 " />
  </div>
);
const CodingRoundContent = () => (
  <div className="w-full flex items-center justify-center h-full relative">
    <Image src={tab} alt="mobile" className="absolute bottom-4 " />
  </div>
);

const allFeatures = [...mainFeatures, ...secondaryFeatures];
const allFeatureContents = [
  <AiResumeScreeningContent key={1} />,
  <RealTimeProctoringContent key={2} />,
  <AiInterviewBuilderContent key={3} />,
  <SkillWiseReportsContent key={4} />,
  <MultiRoundHiringContent key={5} />,
  <CodingRoundContent key={6} />,
];

export default function FeatureShowcasePage() {
  return (
    // The main container is now relative to position the fades and border cards
    <main className="relative min-h-screen w-full  overflow-x-hidden mt-10 overflow-y-hidden sm:overflow-y-auto ">
      {/* --- BORDER CARDS: Positioned absolutely to the full page --- */}
      {/* <div className="absolute top-[322px] w-full flex justify-center">
        <div className="flex justify-between w-[1511px]">
          {topRow.map((card, index) => (
            <BorderCards key={`top-${index}`} {...card} />
          ))}
        </div>
      </div> */}

      {/* <div className="absolute top-[1176px] w-full flex justify-center">
        <div className="flex justify-between w-[1511px]">
          {bottomRow.map((card, index) => (
            <BorderCards key={`bottom-${index}`} {...card} />
          ))}
        </div>
      </div>

      <div className="absolute top-[482px]  h-[654px] flex flex-col justify-between">
        {leftColumn.map((card, index) => (
          <BorderCards key={`left-${index}`} {...card} />
        ))}
      </div>

      <div className="absolute top-[480px] right-0 h-[654px] flex flex-col justify-between">
        {rightColumn.map((card, index) => (
          <BorderCards key={`right-${index}`} {...card} />
        ))}
      </div> */}

      {/* --- CENTRAL CONTENT: This is the container that remains centered and constrained --- */}
<Image
  src={mobileBg}
  alt="bg"
  className="w-full absolute top-20 inset-x-0 h-[calc(100%-2.5rem)] object-cover sm:hidden block"
/>


      <div className="relative w-full sm:min-h-[1539px] flex justify-center px-3  ">
        <div className=" w-full h-full relative flex flex-col items-center pt-15 gap-10">
          {/* Header */}
          <header className=" sm:w-[740px] text-center space-y-4 ">
            <h1 className="text-gray-800 sm:text-5xl text-3xl font-semibold leading-tight">
              Powerful features for faster, smarter teamwork
            </h1>
            <p className="sm:text-zinc-500 text-[#1A2233] sm:text-2xl font-medium">
              100+ tools for faster hiring
            </p>
          </header>
          

          {/* Feature Card Grid */}
          <div className="relative min-h-[1000px] w-full flex items-center justify-center">
          
            <Image
              src={imagesBg}
              alt="bg"
              className="w-full h-full absolute inset-0 hidden sm:block"
            />

            <div className=" grid grid-cols-1 sm:grid-cols-3 place-items-center gap-6 sm:w-[80%] w-full">
              {allFeatures.map((feature, index) => (
                <FeatureCard
                  key={`feature-${index}`}
                  title={feature.title}
                  description={feature.description}
                >
                  {allFeatureContents[index]}
                </FeatureCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
