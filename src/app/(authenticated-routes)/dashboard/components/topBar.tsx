"use client";
import React, { useEffect, useState } from "react";
import one from "@/assets/dashboard/ui/1.svg";
import two from "@/assets/dashboard/ui/2.svg";
import three from "@/assets/dashboard/ui/3.svg";
import four from "@/assets/dashboard/ui/4.svg";
import five from "@/assets/dashboard/ui/5.svg";
import Image from "next/image";
import { getToken } from "@/services/getToken";
import { getHiringData } from "@/services/workspace";

export interface HiringData {
  interview_sent_candidates: number | null;
  selected_candidates: number | null;
  test_attempted_candidates: number | null;
  total_candidates: number | null;
  total_hiring_groups: number | null;
}
enum Label {
  TotalHiringGroups = "total_hiring_groups",
  TotalCandidates = "total_candidates",
  TestAttemptedCandidates = "test_attempted_candidates",
  InterviewSentCandidates = "interview_sent_candidates",
  SelectedCandidates = "selected_candidates",
}

const UI: {
  title: string;
  label: Label;
  img: string;
}[] = [
  {
    title: "Hiring Groups",
    label: Label.TotalHiringGroups,
    img: one,
  },
  {
    title: "Candidates",
    label: Label.TotalCandidates,
    img: two,
  },
  {
    title: "Tests Attempted",
    label: Label.TestAttemptedCandidates,
    img: three,
  },
  {
    title: "Interviews Sent",
    label: Label.InterviewSentCandidates,
    img: four,
  },
  // {
  //   title: "Selected",
  //   label: Label.SelectedCandidates,
  //   img: five,
  // },
];

function TopBar() {
  const [hiringData, setHiringData] = useState<HiringData>({
    total_hiring_groups: 0,
    interview_sent_candidates: 0,
    total_candidates: 0,
    test_attempted_candidates: 0,
    selected_candidates: 0,
  });

  const callGetHiringData = async () => {
    const data = await getHiringData();
    setHiringData(data);
  };
  useEffect(() => {
    callGetHiringData();
  }, []);
  return (
    <div className="px-4 sm:px-6 md:px-0">
      {!hiringData || hiringData.total_hiring_groups == 0 ? (
        <></>
      ) : (
        <div className="flex flex-col sm:flex-col md:flex-row md:justify-between md:items-center gap-3 sm:gap-4 md:gap-[18px]">
          {UI.map((ele, index) => (
            <div
              key={index}
              className="
              flex items-center gap-3 sm:gap-4
              w-full sm:w-full md:w-[231px] 
              h-[80px] sm:h-[88px] md:h-[92px]
              bg-white
              border border-[#ECEDEF] 
              rounded-[8px]
              shadow-[0px_4px_4px_0px_rgba(27,105,248,0.08)]
              px-4 sm:px-[16px] md:px-[18px] py-0
            "
            >
              <Image
                src={ele.img}
                height={42}
                width={42}
                alt={ele.title}
                className="h-[36px] w-[36px] sm:h-[40px] sm:w-[40px] md:h-[42px] md:w-[42px] flex-shrink-0"
              />
              <div className="min-w-0 flex-1">
                <h2
                  className="text-[20px] sm:text-[22px] md:text-[24px] font-bold leading-tight md:leading-[32px] truncate"
                  style={{ letterSpacing: "-2%" }}
                >
                  {hiringData[ele.label]}
                </h2>
                <p
                  className="text-[12px] sm:text-[13px] md:text-[14px] leading-tight md:leading-[20px] text-gray-600 truncate"
                  style={{ letterSpacing: "-2%" }}
                >
                  {ele.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TopBar;