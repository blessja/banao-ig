"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { previousRoundDataAPI } from "@/services/candidate";

import { commentsData } from "../../../../../../../../constants";
import CommentSection from "../../components/commentSection";
import Profile from "../../components/profile";
import Tab1 from "../components/tab1";

import { useEffect, useRef, useState } from "react";
import { RippleLoader } from "@/svg";

import Component1 from "./components/component1";
import Component2 from "./components/component2";
import Component3 from "./components/component3";
import Component4 from "./components/component4";
import Component5 from "./components/component5";
import {
  getCandidateDetails,
  getCheatingStatus,
  getCodingDetails,
  getInterviewStrengths,
  getPsychometrics,
  getSkillsReviews,
  getTranscripts,
} from "@/services/report";
import Transcripts from "./components/transcripts";
import ShimmerFull from "./components/Shimmer";
import Card from "./components/Card";
import { Button } from "@/components/ui/button";
import CandidateReport from "./components/downloadReport/downloadReport";

interface PageProps {
  params: {
    candidateId: number;
    roundId: number;
  };
}
export interface SkillsData {
  skill_name: string;
  score: number;
  level: string;
}

export interface QuestionPart {
  type: "title" | "paragraph" | "example" | "constraint" | string;
  value: string | string[];
}

export interface CodingDetail {
  question: QuestionPart[];
  status: "success" | "fail";
  source_code: string;
}
export interface PsychometricsData {
  subject: string;
  value: number;
  description?: string;
  isPercentage?: boolean;
  unit?: string;
}
const Page = ({ params }: PageProps) => {
  const { roundId, candidateId } = params;
  const [loading, setloading] = useState(false);
  // const [isUserCheated, setIsUserCheated] = useState(false);
  // const [reportData, setreportData] = useState<any>();
  // const [antiCheatData, setantiCheatData] = useState<any>();
  const [prevRoundData, setprevRoundData] = useState<any>();
  const [candidateDetails, setCandidateDetails] = useState<any>();
  const [hasFetched, setHasFetched] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // pdfMake.vfs = pdfFonts.vfs;

  const fetchDetails = async () => {
    try {
      setloading(true);
      setHasFetched(false);
      // const reportData = await candidateInterviewReportAPI(
      //   candidateId,
      //   roundId
      // );
      // const antiCheatData = await candidateInterviewReportAntiCheatDataAPI(
      //   candidateId,
      //   roundId
      // );
      // setreportData(reportData);
      // setantiCheatData(antiCheatData);

      const candidate_details = (await getCandidateDetails(
        candidateId,
        roundId
      )) as { candidate_details: {} };
      console.log("candidate details:", candidate_details);
      const prevRoundData = await previousRoundDataAPI(candidateId, roundId);
      setCandidateDetails(candidate_details.candidate_details);

      setprevRoundData(prevRoundData);
      setHasFetched(true);
    } catch (error) {
      console.error("Failed to fetch details:", error);
    } finally {
      setloading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, []);

  useEffect(() => {
    document.title = "InterviewGod - Interview Report";

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", "InterviewGod - Interview Report");
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:title");
      meta.content = "InterviewGod - Interview Report";
      document.head.appendChild(meta);
    }
  }, []);

  // useEffect(() => {
  //   async function getData() {
  //     // const summary = await getSummaries(candidateId, roundId);
  //     // console.log("summary:", summary);
  //   }
  //   getData();
  // }, []);
  const reportRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative">
      {/* {loading && <RippleLoader />} */}
      {/* <div className="pr-4  sm:pr-8 ">
        {" "}
        <CandidateReport candidateId={candidateId} roundId={roundId} />
      </div> */}
      {/* <Button
        onClick={download}
        disabled={isDownloading}
        className="px-4 py-2 disabled:bg-stone-500 disabled:cursor-not-allowed bg-black text-white cursor-pointer"
      >
        {isDownloading ? "Downloading ..." : "Download"}
      </Button> */}

      <div ref={reportRef}>
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 sm:p-8 ">
          <div className="lg:col-span-4 lg:sticky lg:top-[95px] mb-10 lg:h-[calc(100vh-80px)]">
            <div>
              {loading || !hasFetched ? (
                <Card
                  heading="Candidate details"
                  loading={loading || !hasFetched}
                >
                  <></>
                </Card>
              ) : (
                <Profile
                  user={candidateDetails}
                  interview={true}
                  score={candidateDetails?.score}
                  candidateId={candidateId}
                  roundId={roundId}
                />
              )}
            </div>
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
                        <Tab1
                          data={
                            row?.skill_based_scores || row?.skills_based_reviews
                          }
                        />
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                ))
              : ""}
          </div>
          <div className="lg:col-span-8">
            <Component1 candidateId={candidateId} roundId={roundId} />
            <Component2 candidateId={candidateId} roundId={roundId} />
            <Component3 candidateId={candidateId} roundId={roundId} />
            <Component4
              candidateId={candidateId}
              roundId={roundId}
              final_video_url={candidateDetails?.final_video_url}
            />
            <Transcripts candidateId={candidateId} roundId={roundId} />
            <Component5 candidateId={candidateId} roundId={roundId} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Page;