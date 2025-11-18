"use client";
import React, { useEffect, useState } from "react";
import Image, { StaticImageData } from "next/image";
import logo_white from "@/assets/logo_white.png";
import demoCard from "@/assets/homepage/demoCard.png";

import Link from "next/link";
import Button from "@/components/Button/Button";
import { cn } from "@/lib/utils";
import { LogoIcon } from "@/svg";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import { openPopup } from "@/store/slices/popupSlice";
import { useDispatch } from "react-redux";

import {
  Code,
  ShoppingBag,
  GraduationCap,
  Landmark,
  Radio,
  Stethoscope,
  Truck,
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  ChevronUp,
  Factory,
  BriefcaseBusiness,
  Hammer,
  Pill,
} from "lucide-react";
import {caseStudies, CaseStudiesGrouped } from "../(public)/case-study/casestudiesdata";

// old industries data 
// const industries = [
//   {
//     title: "IT & Software",
//     desc: "Hire and assess top tech talent.",
//     icon: <Code className="w-4 h-4" />,
//   },
//   {
//     title: "Retail & E-Commerce",
//     desc: "High-volume hiring for frontline teams.",
//     icon: <ShoppingBag className="w-4 h-4" />,
//   },
//   {
//     title: "Healthcare",
//     desc: "Efficient hiring for medical staff.",
//     icon: <Stethoscope className="w-4 h-4" />,
//   },
//   {
//     title: "EdTech",
//     desc: "Smarter hiring for teachers and trainers.",
//     icon: <GraduationCap className="w-4 h-4" />,
//   },
//   {
//     title: "BFSI",
//     desc: "Secure & compliant hiring for finance.",
//     icon: <Landmark className="w-4 h-4" />,
//   },
//   {
//     title: "Telecommunications",
//     desc: "Faster hiring for technical and service staff.",
//     icon: <Radio className="w-4 h-4" />,
//   },

//   {
//     title: "Logistics & Supply Chain",
//     desc: "Streamlined hiring for delivery & operations.",
//     icon: <Truck className="w-4 h-4" />,
//   },
// ];

// new industries data 


export const industries = [
  {
    id: "manufacturing",
    title: "Manufacturing",
    desc: "Bridge the skill gap and build your workforce faster.",
    icon: Factory,
  },
  {
    id: "retailEcommerce",
    title: "Retail & E-Commerce",
    desc: "High-volume hiring for frontline teams.",
    icon: ShoppingBag,
  },
  {
    id: "consulting",
    title: "Consulting",
    desc: "Find real problem-solvers, not rehearsed candidates.",
    icon: BriefcaseBusiness,
  },
  {
    id: "financialServices",
    title: "Financial Services",
    desc: "Maintain trust and compliance across every hire.",
    icon: Landmark,
  },
  {
    id: "healthcare",
    title: "Healthcare",
    desc: "Ensure every hire meets safety and compliance standards.",
    icon: Stethoscope,
  },
  {
    id: "logistics",
    title: "Logistics",
    desc: "Manage high-volume, high-turnover hiring with confidence.",
    icon: Truck,
  },
  {
    id: "construction",
    title: "Construction",
    desc: "Eliminate hiring delays across scattered job sites.",
    icon: Hammer,
  },
  {
    id: "pharmaceuticals",
    title: "Pharmaceuticals",
    desc: "Stay compliant while hiring at speed.",
    icon: Pill,
  },
];


const caseStudyLink :{name:string,id:"TechAndInnovation"| "BussinessAndService"|"OperationAndWork"}[] = [
  {
    name: "Technology & Innovation",
    id: "TechAndInnovation"
  
  },
  {
    name: "Business & Services",
    id: "BussinessAndService",
  },
  {
    name: "Operations & Workforce",
    id: "OperationAndWork",
  },
];

interface CardType {
  id: Number;
  image: StaticImageData;
  title: string;
  description: string;
  // link: string;
}

// const caseStudyCards: CardType[] = [
//   {
//     image: demoCard,
//     heading: "Cutting Screening time by 60%",
//     description: "How a SaaS firm streamlined tech hiring.",
//     link: "#",
//   },
//   {
//     image: demoCard,
//     heading: "Smarter Hiring in Telecom Roles",
//     description: "Reducing churn with structured assessments.",
//     link: "#",
//   },
//   {
//     image: demoCard,
//     heading: "Scaling Faculty Recruitment at Speed",
//     description: "How an EdTech grew its teaching team.",
//     link: "#",
//   },
// ];

const features = [
  {
    title: "AI Interviewing",
    description: "Automated AI-driven evaluation.",
    color: "text-purple-600",
    id: "ai-interview",
  },
  {
    title: "AI Assessment",
    description: "Intelligent skill testing.",
    color: "text-purple-600",
    id: "ai-assessment",
  },
  {
    title: "Cheating Detection",
    description: "Auto-detect unfair activity.",
    color: "text-purple-600",
    id: "cheating-detection",
  },
  {
    title: "Face to Face Interviewing",
    description: "Real-time virtual interviews.",
    color: "text-purple-600",
    id: "face-to-face-interviewing",
  },
  {
    title: "Locked Environment",
    description: "Secure, plagiarism-proof setup.",
    color: "text-gray-600",
    id: "locked-environment",
  },
  {
    title: "Head Tracking",
    description: "Monitor focus and movement.",
    color: "text-purple-600",
    id: "head-tracking",
  },
  {
    title: "KYC Authentication",
    description: "Instant identity verification.",
    color: "text-purple-600",
    id: "kyc-authentication",
  },
  {
    title: "Psychometric Analysis",
    description: "Measure traits and behavior.",
    color: "text-gray-600",
    id: "psychometric-analysis",
  },
];

const Card = ({ card }: { card: CardType }) => {
  return (
    <Link href={`/case-study?dep=${card.id}`}>
      {" "}
      <div
        className="w-44 h-64 bg-white rounded-lg border border-gray-200 p-2
    flex flex-col items-center
    "
      >
        <Image
          className="w-40 h-28 rounded-md"
          width={400}
          height={400}
          alt="card-img"
          src={card.image}
        />
        <p
          className="self-stretch justify-start text-black
        my-2
       text-sm font-medium font-inter leading-tight"
        >
          {card.title}
        </p>
        <p className="self-stretch line-clamp-4 justify-center text-zinc-400 text-xs font-normal font-inter leading-3">
          {card.description}
        </p>
        <Link
          href={"/case-study"}
          className="self-end text-right justify-center text-blue-600 text-[10px] 
        mt-auto mb-1.5
        font-normal font-['Helvetica_Neue'] underline leading-none"
        >
          Read more
        </Link>
      </div>
    </Link>
  );
};

const Navbar = ({
  openContact,
  openWishlist,
}: {
  openWishlist?: () => void;
  openContact?: () => void;
}) => {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState(1);
  const [hoverMenu, setHoverMenu] = useState("");
   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
   const [caseStudySelected,setCaseStudySelected]=useState<"TechAndInnovation"| "BussinessAndService"|"OperationAndWork">("TechAndInnovation")
  const [openSections, setOpenSections] = useState({
    features: false,
    industries: false,
    caseStudies: false
  });

  const closeMobileMenu=()=>{
    setMobileMenuOpen(false);
    setOpenSections({
       features: false,
    industries: false,
    caseStudies: false
    })
  }

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section as keyof typeof prev]
    }));
  };
  const pushRouter = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch();
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 1) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  const getCorrectLink = (hash: string) => {
    if (pathname?.includes("/pricing")) {
      pushRouter.push("/");
      setTimeout(() => {
        pushRouter.push(`/${hash}`);
      }, 100);
    } else {
      pushRouter.push(`/${hash}`);
    }
  };
  const navbarTextColor = () => {
    if (pathname == "/stories" && !isScrolled) {
      return "text-white";
    }
    return "text-slate-500";
  };
  return (
    <div
      className={cn(
        "fixed left-0 right-0 top-0 z-50 max-w-[100vw]  flex items-center",
        isScrolled ? "bg-white" : "bg-transparent"
      )}
    >
      <nav
        className={cn(
          " border-gray-200 sticky top-0 transition-all duration-300 z-10 w-screen"
        )}
      >
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          <Link
            href="/"
            className="lg:w-40 w-35 flex items-center space-x-3 rtl:space-x-reverse"
          >
            {pathname == "/stories" ? (
              isScrolled ? (
                <LogoIcon className="" />
              ) : (
                <Image className="" src={logo_white} alt="logo" />
              )
            ) : (
              <LogoIcon className="" />
            )}
          </Link>
          <div className="hidden w-full lg:block lg:w-auto" id="navbar-default">
            <ul className="font-medium flex flex-col p-4 lg:p-0 mt-4 border border-gray-100 rounded-lg lg:flex-row lg:space-x-8 rtl:space-x-reverse lg:mt-0 lg:border-0 items-center">
              {/* <li>
                <p
                  // onClick={() => getCorrectLink("#features")}
                  className={`block py-2 px-3 ${navbarTextColor()}  flex   gap-1 text-sm font-medium font-inter leading-tight md:hover:bg-transparent md:border-0 hover:bg-gradient-to-r from-purple-700 via-indigo-600 to-teal-400 hover:bg-clip-text hover:text-transparent md:p-0 cursor-pointer `}
                >
                  <span>Solutions</span>{" "}
                  <ChevronDown
                    size={20}
                    className="self-start p-0 relative bottom-[2px]"
                  />
                </p>
              </li> */}
              {/* <li className="relative group cursor-pointer">
                <p
                  className={`block py-2 px-3 ${navbarTextColor()} flex gap-1 text-sm font-medium font-inter leading-tight 
    md:hover:bg-transparent md:border-0 md:p-0 cursor-pointer z-5`}
                >
                  <span
                    className="group-hover:bg-gradient-to-r group-hover:from-purple-700 group-hover:via-indigo-600 group-hover:to-teal-400 
                  group-hover:text-transparent group-hover:bg-clip-text transition-all duration-300"
                  >
                    Industries
                  </span>
                  <ChevronDown
                    size={20}
                    className="self-start relative bottom-[2px]"
                  />
                </p>

                <div className="absolute top-0 opacity-0 w-full h-20 hidden group-hover:block" />

                <div className="z-5 absolute left-1/2 -translate-x-1/2 mt-2 rounded-xl shadow-lg border border-purple-200 bg-white p-4 hidden group-hover:block group-hover:translate-y-1 top-5 transition-all duration-300 z-50">
                  <h3 className="text-lg font-semibold mb-4">Industries</h3>
                  <ul className="grid grid-cols-[repeat(3,minmax(220px,1fr))] grid-rows-3 gap-x-4 gap-y-2">
                    {industries.map((item) => (
                      <li key={item.title} className="flex items-start gap-2">
                        <span className="relative top-1">{item.icon}</span>
                        <div className="flex flex-col gap-1 items-start">
                          <p className="font-extrabold text-[15px] bg-gradient-to-r from-[#6F0CD3_0%] via-[#6F0CD3_70%] to-[#39B4BF_100%] text-transparent bg-clip-text">
                            {item.title}
                          </p>
                          <p className="text-gray-500 text-xs font-light">
                            {item.desc}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </li> */}

            

              {/* features  */}
              <li className="relative group cursor-pointer">
                <p
                  className={`block py-2 px-3 ${navbarTextColor()} flex gap-1 text-sm font-medium font-inter leading-tight 
    lg:hover:bg-transparent lg:border-0 lg:p-0 cursor-pointer z-5`}
                >
                  <span
                    className="group-hover:bg-gradient-to-r group-hover:from-purple-700 group-hover:via-indigo-600 group-hover:to-teal-400 
                  group-hover:text-transparent group-hover:bg-clip-text transition-all duration-300"
                  >
                    Solutions
                  </span>
                  <ChevronDown
                    size={20}
                    className="self-start relative bottom-[2px]"
                  />
                </p>
                {/* for making hover effect smoother */}
                <div className="absolute top-0 opacity-0 w-full h-20 hidden group-hover:block" />

                {/*features Dropdown */}
                <div
                  className={`w-[95vw] max-w-[880px] absolute left-1/2 -translate-x-1/2 mt-2 rounded-xl shadow-lg 
                  border border-purple-200 bg-white p-6 
                  hidden
                  group-hover:block group-hover:translate-y-1
                  transition-all duration-300 z-50`}
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  <h1 className="text-xl  mb-4">Features</h1>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-3 gap-y-6">
                    {features.map((feature, index) => (
                      <div
                        key={index}
                        className="space-y-2"
                        onClick={() =>
                          pushRouter.push(`/solutions#${feature.id}`)
                        }
                      >
                        <h2
                          className={` font-bold bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] bg-clip-text text-transparent `}
                        >
                           {feature.title}
                        </h2>
                        <p className="text-[#737780] text-sm">
                          {feature.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </li>

                {/* industries  */}
               <li className="relative group cursor-pointer">
                <p
                  className={`block py-2 px-3 ${navbarTextColor()} flex gap-1 text-sm font-medium font-inter leading-tight 
    lg:hover:bg-transparent lg:border-0 lg:p-0 cursor-pointer z-5`}
                >
                  <span
                    className="group-hover:bg-gradient-to-r group-hover:from-purple-700 group-hover:via-indigo-600 group-hover:to-teal-400 
                  group-hover:text-transparent group-hover:bg-clip-text transition-all duration-300"
                  >
                    industries
                  </span>
                  <ChevronDown
                    size={20}
                    className="self-start relative bottom-[2px]"
                  />
                </p>
                {/* for making hover effect smoother */}
                <div className="absolute top-0 opacity-0 w-full h-20 hidden group-hover:block" />

                {/*industries Dropdown */}
                <div
                  className={`w-[95vw] max-w-[880px] absolute left-1/2 -translate-x-1/2 mt-2 rounded-xl shadow-lg 
                  border border-purple-200 bg-white p-6 
                  hidden
                  group-hover:block group-hover:translate-y-1
                  transition-all duration-300 z-50`}
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  <h1 className="text-xl  mb-4">Industries</h1>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-3 gap-y-6">
                    {industries.map((industry, index) =>{ 
                      const Icon=industry.icon;
                      return(
                      <div
                        key={index}
                        className="space-y-2"
                        onClick={() =>
                          pushRouter.push(`/industries/${industry.id}`)
                        }
                      >
                        <h2
                          className={` font-bold bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] bg-clip-text text-transparent flex gap-2 items-center `}
                        >
                         <Icon className="w-5 h-5 text-[#1A2233]" /> {industry.title}
                        </h2>
                        <p className="text-[#737780] text-sm">
                          {industry.desc}
                        </p>
                      </div>
                    )})}
                  </div>
                </div>
              </li>


              {/* case study */}

              <li className="relative group cursor-pointer">
                <p
                  className={`block py-2 px-3 ${navbarTextColor()} flex gap-1 text-sm font-medium font-inter leading-tight 
    lg:hover:bg-transparent lg:border-0 lg:p-0 cursor-pointer z-5`}
                >
                  <span
                    className="group-hover:bg-gradient-to-r group-hover:from-purple-700 group-hover:via-indigo-600 group-hover:to-teal-400 
                  group-hover:text-transparent group-hover:bg-clip-text transition-all duration-300"
                  >
                    Case Studies
                  </span>
                  <ChevronDown
                    size={20}
                    className="self-start relative bottom-[2px]"
                  />
                </p>
                {/* for making hover effect smoother */}
                <div className="absolute top-0 opacity-0 w-full h-20 hidden group-hover:block" />

                {/* Case study Dropdown */}
                <div
                  className={`w-[95vw] max-w-[880px] absolute left-1/2 -translate-x-1/2 mt-2 rounded-xl shadow-lg 
                  border border-purple-200 bg-white p-4 
                  hidden
                  group-hover:block group-hover:translate-y-1
                  transition-all duration-300 z-50`}
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  <h3 className="text-lg font-semibold mb-4">Case studies</h3>

                  <div className="flex mt-8 gap-4">
                    <ul className="flex flex-col gap-13 w-28 min-h-64">
                      {caseStudyLink.map((c,idx) => (
                        <li
                          key={c.id}
                          className={`text-base font-bold leading-normal
                              transition-all duration-200 font-inter cursor-pointer
                              ${activeCaseStudy === idx+1
                              ? "bg-gradient-to-r from-[#6F0CD3_0%] via-[#6F0CD3_70%] to-[#39B4BF_100%] text-transparent bg-clip-text font-bold"
                              : "text-gray-500 font-normal"
                            }`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveCaseStudy(idx+1);
                            setCaseStudySelected(c.id );
                          }}
                        >
                          {c.name}
                        </li>
                      ))}
                    </ul>
                    
                    {/* cards */}
                    {/* min-w-[710px] */}
                    <div
                      className="bg-[#FAFBFB] border border-gray-200 
                    flex items-center gap-6
                    rounded-lg
                     min-w-[710px]

                      h-66 p-3"
                    >
                      {CaseStudiesGrouped[caseStudySelected].map((data, idx) => {
                        const card = {
                          ...data,
                        image:data.image  || demoCard
                        };
                        return <Card key={idx} card={card} />;
                      })}
                      <div className="w-32 h-64 bg-indigo-50 rounded-md flex items-center justify-center">
                        <Link href={`/case-study#all-case-studies`} className="flex items-center gap-1 justify-start text-blue-600 text-sm font-medium font-inter leading-tight" >
                          View All{" "}
                          <ArrowRight className=" text-blue-600 text-sm" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </li>

              {/* <li>
                <p
                  onClick={() => getCorrectLink("#stack")}
                  className="block py-2 px-3 text-slate-500 text-sm font-medium font-inter leading-tight md:hover:bg-transparent md:border-0 hover:bg-gradient-to-r from-purple-700 via-indigo-600 to-teal-400 hover:bg-clip-text hover:text-transparent md:p-0 cursor-pointer"
                >
                  Supported Stacks
                </p>
              </li> */}

              {/* <li>
                <Link
                  href="/contact"
                  //     onClick={(e) => {
                  //       e.preventDefault();
                  //       e.stopPropagation();
                  //       openContact?.();
                  //     }}
                  className="block py-2 px-3 text-slate-500 text-sm font-medium font-inter leading-tight md:hover:bg-transparent md:border-0 hover:bg-gradient-to-r from-purple-700 via-indigo-600 to-teal-400 hover:bg-clip-text hover:text-transparent md:p-0"
                >
                  Contact Us
                </Link>
              </li> */}
              <li>
                <Link
                  href="/stories"
                  //     onClick={(e) => {
                  //       e.preventDefault();
                  //       e.stopPropagation();
                  //       openContact?.();
                  //     }}
                  className={`block py-2 px-3 ${navbarTextColor()} text-sm font-medium font-inter leading-tight lg:hover:bg-transparent lg:border-0 hover:bg-gradient-to-r from-purple-700 via-indigo-600 to-teal-400 hover:bg-clip-text hover:text-transparent lg:p-0`}
                >
                  Customers
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className={`block py-2 px-3 ${navbarTextColor()} text-sm font-medium font-inter leading-tight lg:hover:bg-transparent lg:border-0 hover:bg-gradient-to-r from-purple-700 via-indigo-600 to-teal-400 hover:bg-clip-text hover:text-transparent lg:p-0`}
                >
                  Pricings
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className={`py-2 px-10 ${navbarTextColor()} text-xs font-medium font-inter leading-tight bg-gray-900 text-white rounded-[8px] inline-block`}
                >
                  Sign in/Sign Up
                </Link>
              </li>

              {/* <li className="relative z-0">
                <div className="relative inline-block group w-full">
                  <Button
                    variant="gradient_cubic"
                    onClick={() =>
                      window.open(
                        "https://meetings.hubspot.com/hello-interviewgodai",
                        "_blank"
                      )
                    }
                    // onClick={() => dispatch(openPopup())}
                    className="relative active:bg-[#F8F8F8] py-2.5 active:left-[0.18rem]  active:top-[0.18rem] overflow-visible text-sm font-medium font-helvetica-neue leading-tight bg-white  border border-purple-700"
                    gradientBGClass="bg-gradient-to-r from-purple-700 to-teal-400"
                  >
                    <span className="absolute inset-0 overflow-hidden">
                      <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                    </span>
                    Book a Demo
                  </Button>
                  <button
                    className="absolute inset-0 h-9 w-full bg-gradient-to-r from-purple-700 to-cyan-500  -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                    id="shadow-button"
                  ></button>
                </div>
              </li> */}

              <li className="relative z-0">
                <div className="relative inline-block group w-full">
                  <Button
                    variant="gradient_cubic"
                    onClick={
                      // () =>
                      //   window.open(
                      //     "https://meetings.hubspot.com/hello-interviewgodai",
                      //     "_blank"
                      //   )
                      () => window.open(
                        `/book-a-demo`,
                        "_blank"
                      )
                      // pushRouter.push("/book-a-demo")
                    }
                    className="relative active:bg-[#F8F8F8] py-2.5 active:left-[0.18rem]  active:top-[0.18rem] overflow-visible text-sm font-medium font-helvetica-neue leading-tight bg-white bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] text-white  border border-purple-700"
                    gradientBGClass="bg-gradient-to-r from-purple-700 to-teal-400"
                  >
                    <span className="absolute inset-0 overflow-hidden">
                      <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                    </span>
                    Book a Demo
                  </Button>
                  <button
                    className="absolute inset-0 h-9 w-full bg-gradient-to-r from-purple-700 to-cyan-500  -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem] opacity-[0.2]"
                    id="shadow-button"
                  ></button>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* mboile navbar  */}
      <button
        
        type="button"
          className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:outline-none lg:hidden absolute right-4 top-4 z-50"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle menu"
      >
         {mobileMenuOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <Menu className="h-6 w-6" />
        )}
      </button>
      <div
        className={cn(
               "fixed inset-0 z-40 bg-white transform transition-all duration-300 ease-in-out lg:hidden",
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
              <div className="flex flex-col h-full overflow-y-auto">
          {/* Menu Header */}
          <div className="flex items-center justify-between px-4 py-4 border-b">
            <Link 
              href="/"
              className="lg:w-40 w-35 flex items-center space-x-3 rtl:space-x-reverse"
              onClick={() => setMobileMenuOpen(false)}
            >
              {pathname === "/stories" ? (
                isScrolled ? (
                  <LogoIcon className="" />
                ) : (
                  <Image className="" src={logo_white} alt="logo" />
                )
              ) : (
                <LogoIcon className="" />
              )}
            </Link>
          </div>

          {/* Menu Content */}
          <nav className="flex-1 px-4 py-2">
            {/* Features Dropdown */}
            <div className="border-b border-gray-100">
              <button
                onClick={() => toggleSection('features')}
                className="w-full flex justify-between items-center py-4 text-base font-medium text-[#737A87]"
              >
                Features
                {openSections.features ? (
                  <ChevronUp className="h-5 w-5 text-[#737A87]" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-[#737A87]" />
                )}
              </button>
              {openSections.features && (
                <div className="pl-4 pb-2 space-y-3">
                  {
                    features.map((feature,idx)=> <Link key={idx} className="block py-2 text-base font-medium bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] bg-clip-text text-transparent" href={`/solutions#${feature.id}`} onClick={closeMobileMenu} >{feature.title}</Link> )
                  }
                </div>
              )}
            </div>

            {/* Industries Dropdown */}
            <div className="border-b border-gray-100">
              <button
                onClick={() => toggleSection('industries')}
                className="w-full flex justify-between items-center py-4 text-base font-medium text-[#737A87]"
              >
                Industries
                {openSections.industries ? (
                  <ChevronUp className="h-5 w-5 text-[#737A87]" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-[#737A87]" />
                )}
              </button>
              {openSections.industries && (
                <div className="pl-4 pb-2 space-y-3">
                  {industries.map((industry,idx)=> <Link key={idx} className="block py-2 text-base font-medium bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] bg-clip-text text-transparent" href={`/industries/${industry.id}`}>{industry.title}</Link> )}
                
                
                </div>
              )}
            </div>

            {/* Case Studies Dropdown */}
            <div className="border-b border-gray-100">
              <button
                onClick={() => toggleSection('caseStudies')}
                className="w-full flex justify-between items-center py-4 text-base font-medium text-[#737A87]"
              >
                Case studies
                {openSections.caseStudies ? (
                  <ChevronUp className="h-5 w-5 text-[#737A87]" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-[#737A87]" />
                )}
              </button>
              {openSections.caseStudies && (
                <div className="pl-4 pb-2 space-y-3">
                  {
                    caseStudies.map((cs,idx)=> <Link key={idx} href={`/case-study?dep=${cs.id}`} className="block py-2 text-base font-medium bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] bg-clip-text text-transparent" onClick={closeMobileMenu} > {cs.title} </Link> )
                  }
                
                </div>
              )}
            </div>

            {/* Other Links */}
            <Link href="/stories" className="block py-4 text-base font-medium text-[#737A87] border-b border-gray-100" onClick={closeMobileMenu}>Customers</Link>
            <Link href="/pricing" className="block py-4 text-base font-medium text-[#737A87] border-b border-gray-100" onClick={closeMobileMenu}>Pricing</Link>

            {/* Auth Buttons */}
            <div className="mt-6 space-y-3">
              <Link
                href="/login"
                className="block text-center py-2.5 px-10 text-xs font-medium font-inter leading-tight bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                onClick={closeMobileMenu}
              >
                Sign in/Sign Up
              </Link>
              
              <div className="relative inline-block group w-full">
                <button
                  onClick={() => {
                    window.open(`/book-a-demo`, "_blank");
                    closeMobileMenu();
                  }}
                  className="relative w-full active:bg-[#F8F8F8] py-2.5 active:left-[0.18rem] active:top-[0.18rem] overflow-visible text-sm font-medium font-helvetica-neue leading-tight bg-white bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] text-white border border-purple-700 rounded-lg"
                >
                  <span className="absolute inset-0 overflow-hidden rounded-lg">
                    <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                  </span>
                  Book a Demo
                </button>
                <div
                  className="absolute inset-0 h-full w-full bg-gradient-to-r from-purple-700 to-cyan-500 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem] opacity-[0.2]"
                />
              </div>
            </div>
          </nav>
        
      </div>
        {/* <Link
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setOpen(false);
            openContact?.();
          }}
          className="block py-2 px-3 text-slate-200 text-sm font-medium font-inter leading-tight md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0"
        >
          Contact Us
        </Link> */}

        <Link
          onClick={
            // () =>
            // window.open(
            //   "https://meetings.hubspot.com/hello-interviewgodai",
            //   "_blank"
            // )
            () => window.open(
              `${window.location.href}book-a-demo`,
              "_blank"
            )
          }
          href="#stack"
          className="block py-2 px-3 text-slate-200 text-sm font-medium font-inter leading-tight md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 "
        >
          Book a demo
        </Link>
        <Link
          href="/login"
          className="block py-2 px-3 text-slate-200 text-sm font-medium font-inter leading-tight md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0"
        >
          Sign in/Sign Up
        </Link>

        <Button
          variant="gradient_cubic"
          onClick={
            // () =>
            //   window.open(
            //     "https://meetings.hubspot.com/hello-interviewgodai",
            //     "_blank"
            //   )
            () => window.open(
              `${window.location.href}book-a-demo`,
              "_blank"
            )
            //  pushRouter.push("/book-a-demo")
          }
          className="relative active:bg-[#F8F8F8] py-2.5 active:left-[0.18rem]  active:top-[0.18rem] overflow-visible text-sm font-medium font-helvetica-neue leading-tight bg-white  "
          gradientBGClass="bg-gradient-to-r from-purple-700 to-teal-400"
        >
          <span className="absolute inset-0 overflow-hidden">
            <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
          </span>
          Book a Demo
        </Button>
      </div>
    </div>
  );
};

export default Navbar;