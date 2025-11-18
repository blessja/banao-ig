"use client";
import BG1 from "@/assets/LandingPageBackgrounds2.png";
import Banner from "../components/Banner";
import HowItWorks from "../components/HowItWorks";
import WhyChooseUs from "../components/WhyChooseUs";
import Gallery from "../components/Gallery";
import Logos from "../components/Logos";
import FAQ from "../components/FAQ";
import Experties from "../components/Expertise";
import Footer from "@/app/components/footer";
import Image from "next/image";
import ai_interview from "@/assets/services/images/ai_interview.svg";
import candidate_assesment from "@/assets/services/images/candidate_assesment.svg";
import cheating_detection from "@/assets/services/images/cheating_detection.svg";
import multi_round from "@/assets/services/images/multi_round.svg";
import result_overview from "@/assets/services/images/result_overview.svg";
import { notFound, useParams, useSearchParams } from "next/navigation";

const Page = () => {
  const searchParams = useSearchParams();

  const data = {
    "multi-round-evaluation": {
      banner: {
        title: "Multi-round Evaluation",
        content:
          "Optimize hiring with a systematic, multi-stage approach and select the right candidate with confidence!",
      },
      expertise: {
        title: "Multi-Round Evaluation for Smarter Hiring",
        content:
          "Refine your hiring process with flexible, multi-round evaluations! Create structured assessments to filter top talent efficiently:",
        expertise_items: [
          {
            id: 1,
            title: "Customize Multiple Rounds",
            description:
              "Set difficulty levels like Easy, Hard, and Technical.",
          },
          {
            id: 2,
            title: "Assess Candidates Step-by-Step",
            description: "Gain deeper insights with a structured approach.",
          },
          {
            id: 3,
            title: "Improve Accuracy in Shortlisting",
            description: "Identify the best talent with precision.",
          },
          {
            id: 4,
            title: "Streamline Recruitment",
            description:
              "Ensure a structured and efficient evaluation process.",
          },
        ],
      },
    },

    "cheating-detection": {
      banner: {
        title: "Cheating Detection",
        content:
          "Protect the credibility of your assessments & interviews with next-gen cheating detection.",
      },

      expertise: {
        title: "AI-Powered Cheating Detection",
        content:
          "Ensure honest and reliable hiring with advanced cheating prevention technology. Our AI-driven system:",
        expertise_items: [
          {
            id: 1,
            title: "Real-Time Fraud Detection",
            description: "Instantly identifies suspicious behavior",
          },
          {
            id: 2,
            title: "Advanced Proctoring Tools",
            description: "Prevents cheating effectively",
          },
          {
            id: 3,
            title: "Assessment Integrity",
            description: "Ensures unbiased evaluations",
          },
          {
            id: 4,
            title: "Trustworthy AI Decisions",
            description: "Enhances hiring accuracy",
          },
        ],
      },
    },

    "results-overview": {
      banner: {
        title: "Results Overview",
        content:
          "Get a complete results overview and make smarter recruitment choices today!",
      },
      expertise: {
        title: "Detailed AI Reports for Clearer Insights",
        content:
          "Make data-driven hiring decisions with comprehensive candidate reports! Easily analyze performance and compare results at a glance:",
        expertise_items: [
          {
            id: 1,
            title: "View Detailed Assessment Reports in Real-Time",
            description: "Access insights instantly for better decisions.",
          },
          {
            id: 2,
            title: "Identify Top Candidates",
            description: "Use clear performance metrics for selection.",
          },
          {
            id: 3,
            title: "Streamline Hiring Decisions",
            description: "Leverage AI-powered insights for accuracy.",
          },
          {
            id: 4,
            title: "Eliminate Guesswork & Hire with Confidence",
            description: "Make data-driven recruitment decisions effortlessly.",
          },
        ],
      },
    },
    "ai-interviewing": {
      banner: {
        title: "AI Interviewing",
        content:
          "Upgrade hiring with AI interviews for faster, smarter decisions!",
      },
      expertise: {
        title: "AI-Driven Interviews: Hire Smarter, Decide Faster",
        content:
          "Let AI handle candidate interviews with precision! Say goodbye to bias and inefficiency—AI-driven interviews ensure a seamless hiring process by:",
        expertise_items: [
          {
            id: 1,
            title: "Asking Job-Relevant Questions Automatically",
            description: "Ensure precise and efficient assessments.",
          },
          {
            id: 2,
            title: "Evaluating Candidates Objectively",
            description: "Use data-driven insights for accuracy.",
          },
          {
            id: 3,
            title: "Saving Time & Resources",
            description: "Enhance efficiency without compromising quality.",
          },
          {
            id: 4,
            title: "Providing a Seamless Interview Experience",
            description: "Ensure smooth and adaptable hiring.",
          },
        ],
      },
    },
    "candidate-assessments": {
      banner: {
        title: "Candidate Assessments",
        content:
          "Boost recruitment with structured assessments to identify top talent. Start now!",
      },
      expertise: {
        title: "Smarter Hiring with Tailored Candidate Assessments",
        content:
          "Looking to hire the best talent? Send custom candidate assessments to evaluate skills effectively. With personalized skill tests, you can:",
        expertise_items: [
          {
            id: 1,
            title: "Create & Distribute Tailored Assessments",
            description: "Effortlessly streamline the process.",
          },
          {
            id: 2,
            title: "Evaluate Candidates with Precision",
            description: "Assess job-specific skills accurately.",
          },
          {
            id: 3,
            title: "Streamline Hiring with Data-Driven Insights",
            description: "Make recruitment efficient and effective.",
          },
          {
            id: 4,
            title: "Eliminate Guesswork & Make Informed Decisions",
            description: "Hire with confidence using real insights.",
          },
        ],
      },
    },
  };
  const {title} = useParams() as { title: string };

  console.log("raw" , title)
  const Maintitle =
    typeof title === "string" ? title : "multi-round-evaluation";

  if (!(Maintitle in data)) {
    return notFound()
  }

  return (
    <div className="px-[82px] font-inter relative overflow-hidden">
      <Image
        className="absolute z-[-1] md:top-[6rem] -top-16 left-1/2 -translate-x-1/2 min-w-[50rem] md:min-w-[auto]"
        src={BG1}
        alt="Description of the image"
      />

      {/* <Image
                src={BG1}
                alt="background image"
                className="scale-x-[-1] z-[-1] absolute top-20rem md:top-[75rem] md:-left-8 min-w-[50rem] md:min-w-[auto] left-[auto]"
            />

            <Image
                className="absolute z-[-1] -top-16 md:top-[120rem] min-w-[50rem] md:min-w-[auto]"
                src={BG1} // replace with your image path
                alt="Description of the image"
            />

            <Image
                src={BG1}
                alt="background image"
                className="scale-x-[-1] z-[-1] absolute top-20rem md:top-[190rem] md:-left-8 min-w-[50rem] md:min-w-[auto] left-[auto]"
            /> */}

      <Banner
        title={data[Maintitle as keyof typeof data].banner.title}
        sub_heading={data[Maintitle as keyof typeof data].banner.content}
      />
      <Experties
        expertise={data[Maintitle as keyof typeof data].expertise.expertise_items}
        title={data[Maintitle as keyof typeof data].expertise.title}
        content={data[Maintitle as keyof typeof data].expertise.content}
        img={
          Maintitle == "ai-interviewing"
            ? ai_interview
            : Maintitle == "candidate-assessments"
            ? candidate_assesment
            : Maintitle == "cheating-detection"
            ? cheating_detection
            : Maintitle == "multi-round-evaluation"
            ? multi_round
            : Maintitle == "results-overview"
            ? result_overview
            : ""
        }
      />
      <HowItWorks />
      <WhyChooseUs />
      <Gallery />
      <Logos />
      <FAQ />
      <Footer  />
    </div>
  );
};
export default Page;