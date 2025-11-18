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

  // Set fixed height based on navbar type
  useEffect(() => {
    if (!checkLoggedIn) {
      // Fixed navbar - needs spacing
      setNavbarHeight(80);
    } else {
      // Sticky navbar - no extra spacing needed
      setNavbarHeight(0);
    }
  }, [checkLoggedIn]);

  const cardArray = [
    {
      endpoint: "hiring_reimagined",
      title: "Hiring, Reimagined",
      description: "Discover how InterviewGod leverages artificial intelligence to revolutionize recruitment and build high-performing teams for tomorrow's challenges",
      icon: "📚",
      link: "https://drive.google.com/file/d/1Os2CxVKrIaCF3uq6BUTiXYb3V0evEpDC/view"
    },
  ];

  return (
    <>
      <Head>
        <title>AI Hiring Solutions Brochures | InterviewGod</title>
        <meta
          name="description"
          content="Download comprehensive brochures about InterviewGod's AI-powered hiring platform. Learn how our intelligent recruitment solutions transform talent acquisition and streamline your hiring process."
        />
        <meta
          name="keywords"
          content="AI hiring, recruitment brochures, talent acquisition, interview platform, hiring automation, AI recruitment, technical hiring, skills assessment"
        />
        <meta property="og:title" content="AI Hiring Solutions Brochures | InterviewGod" />
        <meta
          property="og:description"
          content="Explore how InterviewGod uses AI to revolutionize hiring and build exceptional teams"
        />
        <meta property="og:type" content="website" />
      </Head>

      {/* Render navbar */}
      {checkLoggedIn ? <HRNavbar /> : <Navbar />}

      {/* Main content with dynamic top spacing */}
      <div
        className="relative flex flex-col w-full px-[4.5rem] py-8 gap-8 2xl:px-[calc(50vw-720px+4.5rem)]"
        style={{
          paddingTop: navbarHeight > 0 ? `${navbarHeight + 32}px` : "32px",
        }}
      >
        {loading && <RippleLoader />}

        {/* Page Header */}
        <div className="flex flex-col gap-4 max-w-4xl">
          <h1 className="text-slate-800 text-4xl md:text-5xl font-bold font-inter leading-tight">
            Resources & Brochures
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            Explore our comprehensive collection of resources that showcase how InterviewGod is transforming the future of hiring. 
            Learn about our AI-powered platform, innovative features, and the impact we&apos;re making in talent acquisition across industries.
          </p>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-y border-gray-200">
          <div className="flex flex-col gap-2">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-xl">🤖</span>
            </div>
            <h3 className="font-semibold text-gray-900">AI-Powered Hiring</h3>
            <p className="text-sm text-gray-600">
              Leverage cutting-edge artificial intelligence to streamline your recruitment process
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center">
              <span className="text-xl">⚡</span>
            </div>
            <h3 className="font-semibold text-gray-900">Faster Decisions</h3>
            <p className="text-sm text-gray-600">
              Make informed hiring decisions 10x faster with automated assessments and insights
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
              <span className="text-xl">🎯</span>
            </div>
            <h3 className="font-semibold text-gray-900">Better Matches</h3>
            <p className="text-sm text-gray-600">
              Find the perfect candidates with precision matching and skill-based evaluations
            </p>
          </div>
        </div>

        {/* Brochures Grid */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Brochures</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {cardArray.map((card) => (
            <a key={card.endpoint} href={card.link} target="_blank" rel="noopener noreferrer">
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
                  <svg
                    className="w-5 h-5 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </a>
          ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8 bg-gradient-to-r from-purple-50 to-cyan-50 rounded-2xl p-8 border border-purple-100">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Ready to Transform Your Hiring?
              </h2>
              <p className="text-gray-600">
                Discover how InterviewGod can help you build exceptional teams with AI-powered recruitment solutions.
              </p>
            </div>
            <div className="flex gap-4">
              <Link href="/signup">
                <Button className="bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
                  Get Started Free
                </Button>
              </Link>
              <Link
                onClick={() =>
                  window.open(
                    "https://meetings.hubspot.com/hello-interviewgodai",
                    "_blank"
                  )
                }
                href="#stack"
              >
                <Button className="bg-white text-purple-700 px-6 py-3 rounded-lg font-semibold border-2 border-purple-200 hover:bg-purple-50 transition-all duration-300">
                  Contact Sales
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
