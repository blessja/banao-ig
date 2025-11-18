import Image from "next/image";
import { FC } from "react";
import user_detail from "@/assets/stack/images/user_detail.svg";
import { Clipboard, Search, Eye, FileText, LucideIcon } from "lucide-react";
import GradientTextComponent from "@/components/Text/GradientText";


interface pageProps {}

const page: FC<pageProps> = () => {
  // const howItWorksArr = [
  //     {
  //         index: "01",
  //         title: "Test Creation",
  //         subTitle: "AI auto-generates tests for [stack name] based on skills like [specific skills, e.g., Python, SQL, or Machine Learning]",
  //     },
  //     {
  //         index: "02",
  //         title: "Candidate Assessment",
  //         subTitle: "AI conducts a technical and situational test (e.g., solve coding challenges or real-world data problems).",
  //     },
  //     {
  //         index: "03",
  //         title: "Soft Skills Evaluation",
  //         subTitle: "AI evaluates communication, critical thinking, and problem-solving approaches.",
  //     },
  //     {
  //         index: "04",
  //         title: "Actionable Insights",
  //         subTitle: "Detailed reports on technical accuracy, soft skills, and stack-specific readiness.",
  //     },
  // ]

  type IconName = "Clipboard" | "Search" | "Eye" | "FileText";

  interface HowItWorksItem {
    id: number;
    icon: IconName;
    title: string;
    content: string;
  }

  const howItWorksArr: HowItWorksItem[] = [
    {
      id: 1,
      icon: "Clipboard" as IconName,
      title: "AI Interview Execution",
      content: "AI conducts interviews with tailored questions in real-time.",
    },
    {
      id: 2,
      icon: "Search" as IconName,
      title: "AI Interview Execution",
      content: "AI conducts interviews with tailored questions in real-time.",
    },
    {
      id: 3,
      icon: "Eye" as IconName,
      title: "Cheating Detection",
      content: "AI monitors for unusual behavior to ensure test integrity.",
    },
    {
      id: 4,
      icon: "FileText" as IconName,
      title: "Insightful Reports",
      content: "Receive detailed performance reports for each candidate.",
    },
  ];

  const IconComponents: Record<IconName, LucideIcon> = {
    Clipboard: Clipboard,
    Search: Search,
    Eye: Eye,
    FileText: FileText,
  };

  return (
  
    <div className="w-full h-auto font-inter flex justify-center items-center mt-38 flex-col borde">
      <div className="w-[251px] h-13 mt-[34px]">
        <h1 className="text-[38px] font-bold leading-[52px] tracking[-2%] text-center ">
          <GradientTextComponent text={"How It Works"}/> 
        </h1>
      </div>
      <div className="flex flex-wrap gap-8 mt-[calc(150px-86px)]">
        {howItWorksArr?.map((item) => {
          const IconComponent = IconComponents[item.icon];
          return (
            <div
              key={item.id}
              className="w-[297px] h-[216px] rounded-3xl border border-[#E8F0FE] bg-[#E8F0FE]"
            >
              <IconComponent size={32} color="#134AAE" className="mt-7 ml-6" />
              <div className="flex flex-col ml-6 mt-[calc(88px-60px)]">
                <div className="w-[187px] h-8 mb-3 whitespace-nowrap">
                  <span className="font-semibold text-[18px] tracking-[-2%] leading-[32px] text-[#104097]">
                    {item?.title}
                  </span>
                </div>
                <div className="w-[249px] h-14">
                  <span className="text-[16px] tracking-[-2%] leading-[28px] font-normal text-[#104097]">
                    {item?.content}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default page;
