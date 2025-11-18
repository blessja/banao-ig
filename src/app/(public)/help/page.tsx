"use client";
import Navbar from "@/app/components/navbar";
import Button from "@/components/Button/Button";
import HRNavbar from "@/components/Navbar/HRNavbar";
import { MainState } from "@/store/store";
import { RippleLoader } from "@/svg";
import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const Page: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [navbarHeight, setNavbarHeight] = useState(0);
  const { checkLoggedIn } = useSelector((state: MainState) => state.authSlice);

  // Simple approach: Set fixed height based on navbar type
  useEffect(() => {
    if (!checkLoggedIn) {
      // Fixed navbar - needs spacing
      setNavbarHeight(80); // Adjust this value based on your navbar height
    } else {
      // Sticky navbar - no extra spacing needed
      setNavbarHeight(0);
    }
  }, [checkLoggedIn]);

const cardArray = [
  {
    endpoint: "onboarding",
    title: "Onboarding",
    description:
      "New to InterviewGOD? Read these articles to make the most of our customizable platform!",
    icon: "📚"
  },
  {
    endpoint: "create_hiring_group",
    title: "Creating Hiring Groups",
    description:
      "Learn how to create hiring groups tailored for specific roles.",
    icon: "👥"
  },
  {
    endpoint: "create_interview",
    title: "Create Interviews",
    description:
      "Discover how to design customizable interviews for your candidates.",
    icon: "💬"
  },
  {
    endpoint: "create_assessment",
    title: "Create Assessments",
    description:
      "Step-by-step guide to creating effective candidate assessments.",
    icon: "📝"
  },
  {
    endpoint: "check_result",
    title: "Check Results",
    description:
      "Find out how to review and analyze candidate results efficiently.",
    icon: "📊"
  },
  {
    endpoint: "linkedin_integration",
    title: "LinkedIn Integration",
    description:
      "Learn how to connect and leverage LinkedIn to streamline candidate sourcing and profile imports.",
    icon: "🔗"
  },
  {
    endpoint: "naukri_integration",
    title: "Naukri Integration",
    description:
      "Learn how to connect and leverage Naukri to streamline candidate sourcing and profile imports.",
    icon: "📑"
  }
];


  useEffect(() => {
    document.title =
      "InterviewGod - Recruitment Resources | E-Books, Guides & Tips";

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Access free e-books, recruitment guides, and expert tips on transforming your hiring process with Interview God's AI-powered solutions."
      );
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content =
        "Access free e-books, recruitment guides, and expert tips on transforming your hiring process with Interview God's AI-powered solutions.";
      document.head.appendChild(meta);
    }

    // Update OG title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute(
        "content",
        "InterviewGod - Recruitment Resources | E-Books, Guides & Tips"
      );
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:title");
      meta.content =
        "InterviewGod - Recruitment Resources | E-Books, Guides & Tips";
      document.head.appendChild(meta);
    }

    // Update OG description
    const ogDescription = document.querySelector(
      'meta[property="og:description"]'
    );
    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        "Access free e-books, recruitment guides, and expert tips on transforming your hiring process with Interview God's AI-powered solutions."
      );
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:description");
      meta.content =
        "Access free e-books, recruitment guides, and expert tips on transforming your hiring process with Interview God's AI-powered solutions.";
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <>
      {/* Render navbar */}
      {checkLoggedIn ? <HRNavbar /> : <Navbar />}
      
      {/* Main content with dynamic top spacing */}
      <div 
        className="relative flex flex-col w-full px-[4.5rem] py-8 gap-6 2xl:px-[calc(50vw-720px+4.5rem)]"
        style={{ 
          paddingTop: navbarHeight > 0 ? `${navbarHeight + 32}px` : '32px' // 32px is the original py-8 top padding
        }}
      >
        {loading && <RippleLoader />}

        <div className="flex justify-between items-center">
          <p className="text-slate-800 text-[1.75rem] font-bold font-inter leading-loose">
            Help Docs
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {cardArray.map((card) => (
            <Link key={card.endpoint} href={`/help/${card.endpoint}`}>
              <div className="group relative bg-white rounded-xl border border-gray-200 p-6 h-full cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-100 hover:border-purple-200">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#6f0cd3] to-[#39b4bf] rounded-t-xl transform origin-left transition-all duration-300 group-hover:h-2" />
                
                <div className="mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-50 to-cyan-50 rounded-lg flex items-center justify-center text-2xl group-hover:from-purple-100 group-hover:to-cyan-100 transition-colors duration-300">
                    {card.icon}
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-purple-700 transition-colors duration-300">
                    {card.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    {card.description}
                  </p>
                </div>
                
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                  <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default Page;