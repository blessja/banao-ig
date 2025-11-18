import Navbar from "@/app/components/navbar";
import React from "react";
import f1 from "@/assets/features/f1.svg";
import f2 from "@/assets/features/f2.svg";
import f3 from "@/assets/features/f3.svg";
import f4 from "@/assets/features/f4.svg";
import f5 from "@/assets/features/f5.svg";
import f6 from "@/assets/features/f6.svg";
import f7 from "@/assets/features/f7.svg";
import f8 from "@/assets/features/f8.svg";
import FeatureImageLeft from "./components/FeatureImageLeft";
import FeatureImageRight from "./components/FeatureImageRight";
import FotterCard from "./components/FotterCard";
import Footer from "@/app/components/footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI-Powered Hiring Solutions & Interview Tools | InterviewGod",
  description: "Discover InterviewGod's comprehensive AI-powered hiring tools: AI interviews, cheating detection, face-to-face interviewing, assessments, KYC authentication, psychometric analysis, and more. Make smarter hiring decisions with advanced AI technology.",
  keywords: [
    "AI interview platform",
    "automated interview software",
    "AI hiring tools",
    "cheating detection system",
    "video interview platform",
    "AI assessment software",
    "psychometric analysis",
    "KYC authentication",
    "head tracking technology",
    "secure interview environment",
    "candidate screening tools",
    "remote hiring solutions",
    "AI recruitment technology",
    "interview automation",
    "talent assessment platform"
  ],
  openGraph: {
    title: "AI-Powered Hiring Solutions & Interview Tools | InterviewGod",
    description: "From candidate verification to psychometric analysis, InterviewGod brings everything you need to make smarter hiring decisions—powered by AI, driven by accuracy.",
    type: "website",
    url: "https://interviewgod.ai/solutions",
    siteName: "InterviewGod",
    // images: [
    //   {
    //     url: "/og-solutions.png", 
    //     width: 1200,
    //     height: 630,
    //     alt: "InterviewGod AI Hiring Solutions",
    //   },
    // ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI-Powered Hiring Solutions & Interview Tools | InterviewGod",
    description: "Discover comprehensive AI-powered hiring tools for smarter recruitment decisions.",
    // images: ["/og-solutions.png"],
  },
  alternates: {
    canonical: "https://interviewgod.ai/solutions",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// import { Description } from "@radix-ui/react-toast";

const FeaturesData = [
  {
    image: f1,
    title: "AI Interview",
    description:
      "Let AI handle the first round. The system intelligently asks context-aware questions, analyzes voice tone and facial expressions, and scores responses based on confidence and relevance — helping you shortlist the best candidates instantly.",
  },
  {
    image: f2,
    title: "Cheating Detection",
    description:
      "Maintain assessment integrity with advanced AI monitoring. The system automatically identifies suspicious behavior like multiple faces, background noise, or tab switching — ensuring every evaluation is fair, transparent, and tamper-proof.",
  },
  {
    image: f3,
    title: "Face-to-Face Interviewing",
    description:
      "Recreate the real interview experience virtually. Conduct live, two-way video interviews with built-in tools for scoring, note-taking, and performance review — making remote hiring feel just as natural as being in the same room.",
  },
  {
    image: f4,
    title: "AI Assessment",
    description:
      "Assess technical and cognitive skills with precision. Our AI-powered assessments adapt dynamically to candidate performance, offering a balanced and data-backed measure of their abilities across multiple domains.",
  },
  {
    image: f5,
    title: "Locked Environment",
    description:
      "Ensure a secure and controlled evaluation setting. The platform automatically restricts screen sharing, tab changes, or third-party tools, guaranteeing that every assessment is conducted under strict supervision.",
  },
  {
    image: f6,
    title: "Head Tracking",
    description:
      "Track focus and presence effortlessly. Using computer vision, the system monitors head and face orientation throughout the session to detect distraction, inattention, or suspicious movements in real time.",
  },
  {
    image: f7,
    title: "Psychometric Analysis",
    description:
      "Gain deep insights into candidate behavior and personality. AI evaluates cognitive traits, emotional balance, and role compatibility to help you understand how a candidate might perform and collaborate in your organization.",
  },
  {
    image: f8,
    title: "KYC Authentication",
    description:
      "Authenticate every candidate before they begin. The system matches their photo ID to confirm identity, preventing impersonation and maintaining credibility across all assessments.",
  },
];

const FeaturesPage = () => {
  // Helper function to convert title to SEO-friendly slug
  const titleToSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w-]/g, '');
  };

  return (
    <div>
      <Navbar />

      {/* hero text  */}
      <div className="mt-20 sm:mt-30 md:mt-40 w-full sm:w-[90%] md:w-[650px] mx-auto mb-10 sm:mb-15 md:mb-20 px-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl leading-8 sm:leading-10 md:leading-[52px] text-center font-bold">
          All the{" "}
          <span className="bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] bg-clip-text text-transparent">
            Tools
          </span>{" "}
          you need to <br className="hidden sm:block" /> Hire Better
        </h1>
        <p className="text-center text-sm sm:text-base leading-5 sm:leading-6 mt-2 sm:mt-3">
          From candidate verification to psychometric analysis, InterviewGod
          brings everything you need to make smarter hiring decisions—powered by
          AI, driven by accuracy.
        </p>
      </div>

      {/* content cards  */}
      <div className="mt-10 sm:mt-20 md:mt-30">
        {FeaturesData.map((feature, idx) => {
          const featureId = titleToSlug(feature.title);
          
          if (idx % 2 == 0) {
            if (idx == 0)
              return (
                <FeatureImageLeft
                key={feature.title}
                  data={feature}
                  textDir="left"
                  id={featureId}
                />
              );

            return (
              <FeatureImageLeft
              key={feature.title}
                data={feature}
                textDir="right"
                id={featureId}
              />
            );
          }
          return <FeatureImageRight data={feature} id={featureId} key={feature.title} />;
        })}
      </div>

      {/* fotter card  */}
      <Footer/>
    </div>
  );
};

export default FeaturesPage;
