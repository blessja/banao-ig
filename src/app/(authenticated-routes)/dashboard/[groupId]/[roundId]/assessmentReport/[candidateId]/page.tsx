"use client";
import React, { useEffect, useState } from "react";
import Profile from "../../components/profile";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CloudArrowDownIcon, ShareIcon } from "@heroicons/react/24/outline";
import { useToast } from "@/components/ui/use-toast";
import { Separator } from "@radix-ui/react-select";
import Tab1 from "../components/tab1";
import Tab1PreviousRound from "../../interviewReport/components/tab1";
import CommentSection from "../../components/commentSection";
import { Subtitles } from "lucide-react";
import Tab2 from "../components/tab2";
import Tab3 from "../components/tab3";
import cloud_icon from "@/assets/dashboard/icons/cloud_download.svg";

import {
  cheatingData,
  commentsData,
  performanceData,
  userData,
} from "../../../../../../../../constants";
import {
  candidateAssessmentReportAPI,
  candidateInterviewReportAntiCheatDataAPI,
  downloadReportAPI,
  previousRoundDataAPI,
} from "@/services/candidate";
import { RippleLoader } from "@/svg";
import Tab4 from "../components/tab4";
import Image from "next/image";

interface PageProps {
  params: {
    candidateId: number;
    roundId: number;
  };
}

const Page = ({ params }: PageProps) => {
  const { roundId, candidateId } = params;
  const [loading, setloading] = useState(false);
  const [reportData, setreportData] = useState<any>();
  const [antiCheatData, setantiCheatData] = useState<any>();
  const [isUserCheated, setIsUserCheated] = useState(false);
  const [prevRoundData, setprevRoundData] = useState<any>();
  const { toast } = useToast();

  const fetchDetailss = async () => {
    try {
      setloading(true);
      const reportData = await candidateAssessmentReportAPI(
        candidateId,
        roundId
      );
      const antiCheatData = await candidateInterviewReportAntiCheatDataAPI(
        candidateId,
        roundId
      );

      const prevRoundData = await previousRoundDataAPI(candidateId, roundId);

      setreportData(reportData);
      setantiCheatData(antiCheatData);
      setprevRoundData(prevRoundData);
    } catch (error) {
      console.error("Failed to fetch details:", error);
    } finally {
      setloading(false);
    }
  };

  useEffect(() => {
    fetchDetailss();
  }, []);

  useEffect(() => {
    if (
      reportData &&
      Object.values(reportData.cheating_status).includes(true)
    ) {
      setIsUserCheated(true);
    }
  }, [reportData]);

  useEffect(() => {
    document.title = "InterviewGod - Assessment Report";

    // Update OG title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", "InterviewGod - Assessment Report");
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:title");
      meta.content = "InterviewGod - Assessment Report";
      document.head.appendChild(meta);
    }
  }, []);

  async function handleDownloadReport(): Promise<void> {
    try {
      const response = await downloadReportAPI(candidateId, roundId);

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const htmlContent = await response.text();

      const blob = new Blob([htmlContent], { type: "text/html" });
      const url = URL.createObjectURL(blob);

      const printWindow = window.open(url, "_blank");

      if (printWindow) {
        printWindow.onload = () => {
          setTimeout(() => {
            printWindow.print();
            URL.revokeObjectURL(url);
          }, 500);
        };
      }
    } catch (error) {
      console.error("Error downloading the report:", error);
      toast({
        variant: "destructive",
        description: "Something went wrong",
      });
      throw error;
    }
  }

  return (
    <div className="relative">
      {loading && <RippleLoader />}
      <header></header>
      <main className=" grid grid-cols-12 gap-4 p-8 px-20">
        <div className=" col-span-4">
          <Profile
            user={reportData?.candidate_details}
            interview={true}
            score={reportData?.candidate_details?.score}
            candidateId={candidateId}
            roundId={roundId}
          />
        </div>
        <div className=" col-span-8">
          <Tabs defaultValue="performance" className=" border rounded-lg p-4">
            <header className=" flex justify-between">
              <div>
                <TabsList className=" w-full bg-transparent flex items-center">
                  <TabsTrigger
                    className=" data-[state=active]:border-b-4 border-black rounded-none"
                    value="performance"
                  >
                    Performance
                  </TabsTrigger>

                  <TabsTrigger
                    className=" data-[state=active]:border-b-4 border-black rounded-none"
                    value="questions"
                  >
                    Assessment Round
                  </TabsTrigger>
                  <TabsTrigger
                    className=" data-[state=active]:border-b-4 border-black rounded-none"
                    value="coding"
                  >
                    Coding Round
                  </TabsTrigger>
                  <TabsTrigger
                    className=" data-[state=active]:border-b-4 border-black rounded-none"
                    value="cheating-detection"
                  >
                    Cheating detection{" "}
                    {isUserCheated && (
                      <p className="w-[8px] h-[8px] rounded-[8px] bg-[#D11B1B] ml-[4px]"></p>
                    )}
                  </TabsTrigger>
                </TabsList>
              </div>

              <div className="flex gap-4">
                {/* <Share2 className="text-gray-500 cursor-pointer" size={20} /> */}
                <Image
                  src={cloud_icon}
                  className="text-gray-500 cursor-pointer h-6 w-6"
                  alt="download_report"
                  onClick={handleDownloadReport}
                />
              </div>
            </header>

            <main className="">
              <TabsContent value="performance">
                <Tab1 data={reportData?.topic_percentages} />
              </TabsContent>
              <TabsContent value="questions">
                <Tab4 data={reportData?.candidate_response} />
              </TabsContent>
              <TabsContent value="coding">
                <Tab3 data={reportData?.coding_details} />
              </TabsContent>
              <TabsContent value="cheating-detection">
                <Tab2
                  data={reportData?.cheating_status}
                  images={antiCheatData?.presigned_urls}
                />
              </TabsContent>
            </main>
          </Tabs>
          <CommentSection comments={commentsData} />
          {prevRoundData && prevRoundData.length
            ? prevRoundData.map((row: any, index: number) => (
                <Accordion
                  key={index}
                  type="single"
                  collapsible
                  className="w-full p-4 border rounded-md"
                >
                  <AccordionItem value="item-1">
                    <AccordionTrigger className="">
                      Round {index + 1} Result
                    </AccordionTrigger>
                    <AccordionContent>
                      <Tab1PreviousRound data={row?.skill_based_scores} />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              ))
            : ""}
        </div>
      </main>
    </div>
  );
};

export default Page;
