import Image from "next/image";
import React, { useEffect, useState } from "react";
import instruction_1 from "@/assets/interview/images/instruction_1.svg";
import instruction_2 from "@/assets/interview/images/instruction_2.svg";
import instruction_3 from "@/assets/interview/images/instruction_3.svg";
import warnning from "@/assets/interview/images/wanning.svg";
import Button from "@/components/Button/Button";
import { StaticImageData } from "next/image";
import { useRouter } from "next/navigation";
import { CustomSpinner } from "@/svg";
import { motion } from "framer-motion";

interface SetupInstructionItem {
  title: string;
  points: string[];
  imageUrl: StaticImageData;
}

interface WarningItem {
  text: string;
  highlightedText: string;
}
interface Props {
  interviewToken: string;
  email: string;
  name: string;
}
const SetupInstructionsComponent: React.FC<Props> = ({
  interviewToken,
  email,
  name,
}) => {
  const router = useRouter();
  const [isWaiting, setIsWaiting] = useState(false);

  const setupInstructions: SetupInstructionItem[] = [
    {
      title: "Set Up Your Environment",
      points: [
        "Choose a quiet, distraction-free space.",
        "Ensure stable internet, working camera & mic.",
        "Sit in a well-lit area with a clean, professional background.",
        "Keep a water bottle nearby in case you feel thirsty.",
      ],
      imageUrl: instruction_1,
    },
    {
      title: "Use Proper Audio And Video Equipment",
      points: [
        "Use headphones to improve audio clarity and reduce echo.",
        "Speak clearly and look directly at the camera for better communication.",
        "Keep your face visible throughout.",
      ],
      imageUrl: instruction_2,
    },
    {
      title: "Integrity & Authenticity",
      points: [
        "This interview is monitored to ensure fairness.",
        "Plagiarism or use of AI-generated responses will result in disqualification.",
        "Avoid switching tabs/windows - this is tracked.",
        "Exiting or minimizing full-screen mode may lead to interview termination.",
      ],
      imageUrl: instruction_3,
    },
  ];

  const warning: WarningItem = {
    text: "Suspicious activity may lead to ",
    highlightedText: "immediate interview termination.",
  };

  useEffect(() => {
    return () => {
      setIsWaiting(false);
    };
  }, []);

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="hidden md:block max-w-[732px] mt-20 mx-auto font-inter bg-[#FFFFFF] p-6 pb-2 rounded-xl border border-[#ECEDEF] "
    >
      <div className="">
        {setupInstructions?.map((item, index) => {
          return (
            <div key={index} className="flex mb-6">
              <div className="w-52 h-28">
                <Image
                  src={item?.imageUrl}
                  alt="Prepare Your Setup"
                  width={150}
                  height={100}
                  className="w-full h-full object-center"
                />
              </div>
              <div className="ml-6">
                <p className="text-sm font-medium leading-5 tracking-[-1%] text-[#152137]">
                  {item?.title}
                </p>
                <ul className="w-[510px] h-15 font-normal text-sm tracking-[-1%] text-[#8F949F] mt-2 list-disc ml-6">
                  {item?.points?.map((point, index) => {
                    return <li key={index}>{point}</li>;
                  })}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-[#F34B3F0A] w-[684px] mx-auto flex justify-center items-center mt-5 p-[10px] rounded-2xl">
        <div className="w-[42px] h-8">
          <Image src={warnning} alt="warnning" width={42} height={32} />
        </div>
        <p className="w-[421px] h-6  tracking-[-1%] text-sm leading-6 ml-4">
          Suspicious activity may lead to{" "}
          <span className="text-[#F34B3F]">
            immediate interview termination.
          </span>
        </p>
      </div>
      <div>
        <div className="relative w-[684px] mx-auto z-0 mt-4">
          <div className="relative w-full inline-block group">
            <Button
              onClick={() => {
                setIsWaiting(true);
                router.push(
                  `/start-interview?token=${interviewToken}&email=${email}&name=${name}`
                );
              }}
              variant="cubic"
              type="submit"
              className="relative peer active:bg-[#F8F8F8] py-2.5 active:left-[0.18rem]  active:top-[0.18rem] overflow-visible border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white border text-slate-800 "
            >
              <span className="absolute inset-0 overflow-hidden">
                <span className="block  w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-160"></span>
              </span>
              <p className="text-sm font-medium font-inter leading-tight">
                {isWaiting ? (
                  <div className="flex justify-center items-center h-[18px]">
                    <CustomSpinner />
                  </div>
                ) : (
                  "Start the test"
                )}
              </p>
            </Button>
            <button
              className="absolute peer-active:bg-white inset-0 h-9 w-full bg-black border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
              id="shadow-button"
            ></button>
          </div>
        </div>
      </div>
      <div className="mx-auto text-center mt-8 w-[243px] h-5 text-sm tracking-[-1%] whitespace-nowrap">
        <p className="text-[#8F949F]">
          Click &quot;Proceed&quot; to start the interview.
        </p>
      </div>
    </motion.div>
  );
};

export default SetupInstructionsComponent;
