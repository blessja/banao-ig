import Image from "next/image";
import { FC } from "react";
import chartIcon from "@/assets/stack/icons/chart.svg";
import laptopIcon from "@/assets/stack/icons/laptop.svg";
import clipboardIcon from "@/assets/stack/icons/clipboard.svg";
import filesIcon from "@/assets/stack/icons/files.svg";
import GradientTextComponent from "@/components/Text/GradientText";
import { FileText } from "lucide-react";

interface pageProps {}

const page: FC<pageProps> = () => {
  //   const whyChooseUs = [
  //     {
  //       image: laptopIcon,
  //       title: "AI-Powered, Data-Driven Evaluations",
  //       subTitle:
  //         "Leverage cutting-edge AI to assess candidates with precision and fairness, ensuring an unbiased hiring process.",
  //     },
  //     {
  //       image: chartIcon,
  //       title: "Real-World Skill Testing",
  //       subTitle:
  //         "Our platform simulates real-world challenges tailored to [Stack Name], allowing you to evaluate practical problem-solving abilities.",
  //     },
  //     {
  //       image: filesIcon,
  //       title: "Comprehensive Skill Breakdown",
  //       subTitle:
  //         "Get deep insights into technical proficiency and problem-solving with detailed reports on candidate performance.",
  //     },
  //     {
  //       image: clipboardIcon,
  //       title: "Adaptive Assessments",
  //       subTitle:
  //         "AI-driven difficulty adjustment ensures candidates are tested at their true skill level, making evaluations more accurate and efficient.",
  //     },
  //   ];

  const whyChooseUs = [
    {
      id: 1,
      title: "Real-Time Cheating Detection",
      content: "Receive detailed performance reports for each candidate.",
    },
    {
      id: 2,
      title: "Customizable Tests",
      content: "Adapt questions to match job roles and difficulty levels.",
    },
    {
      id: 3,
      title: "Instant Reports",
      content:
        "Detailed analytics with actionable insights, delivered instantly.",
    },
  ];

  return (

    <div className="w-full h-[525px] mt-20 font-inter flex flex-col justify-center items-center">
      <div className="w-[864px] h-[52px] text-center">
        <h1 className="font-bold text-[40px] leading-[52px] tracking-[-2%] text-center bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] text-transparent bg-clip-text">
          
          <GradientTextComponent text={"Why Choose Our AI Assessments"}/>
        </h1>
      </div>
      <div className="mt-16 p-[1px] bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF] rounded-3xl">
        <div className="bg-white w-[1282px] h-[283px] rounded-3xl flex justify-between relative">
          {whyChooseUs?.map((item, index) => {
            return (
              <>
                <div
                  key={item?.id}
                  className={`w-[340px] h-[188px] pt-12 ${
                    item.id == 1 ? "pl-10" : ""
                  }`}
                >
                  <FileText size={28} className="mt-7 ml-6" color="#2970EA" />
                  <div className="flex flex-col mt-4 ml-6">
                    <span className="w-full h-[25px] font-semibold text-[18px] whitespace-nowrap leading-8 tracking-[-2%] bg-gradient-to-r from-[#2970EA] to-[#1B4AEF] text-transparent bg-clip-text">
                      {item?.title}
                    </span>
                    <span className="w-[292px] h-[55px] text-[16px] font-normal leading-7 tracking-[-2%] mt-3">
                      {item?.content}
                    </span>
                  </div>
                </div>
                {index < whyChooseUs.length - 1 && (
                  <div className="w-[1px] h-[235px] bg-gradient-to-b from-[#6F0CD3] to-[#39B4BF] self-center" />
                )}
              </>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default page;
