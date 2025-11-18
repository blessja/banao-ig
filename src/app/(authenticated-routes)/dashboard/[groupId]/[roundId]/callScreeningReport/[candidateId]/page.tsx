"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { candidateCallScreeningReportAPI } from "@/services/candidate";
import { useEffect, useState } from "react";
import { RippleLoader } from "@/svg";
import Profile from "../../components/profile";
import Tab1 from "../components/tab1";
import Tab2 from "../components/tab2";
import DownloadReportAi from "../components/downloadReport";

interface PageProps {
  params: {
    candidateId: number;
    roundId: number;
  };
}

const Page = ({ params }: PageProps) => {
  const { roundId, candidateId } = params;
  const [loading, setLoading] = useState(true);
  const [reportData, setReportData] = useState<any>(null);

  // Fetches the report data from the API
  const fetchDetails = async () => {
    try {
      setLoading(true);
      const data = await candidateCallScreeningReportAPI(candidateId, roundId);
      setReportData(data);
    } catch (error) {
      console.error("Failed to fetch call screening report:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [candidateId, roundId]);

  // Sets the document title
  useEffect(() => {
    document.title = "InterviewGod - Call Screening Report";
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", "InterviewGod - Call Screening Report");
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:title");
      meta.content = "InterviewGod - Call Screening Report";
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <div className="relative">
      {loading && <RippleLoader />}
      <main className="grid grid-cols-12 gap-4 p-8 px-20">
        {/* Left Column: Candidate Profile */}
        <div className="col-span-4 sticky top-[95px] h-[calc(100vh-80px)]">
          <Profile
            user={reportData?.candidate_details}
            interview={true}
            score={reportData?.score}
            candidateId={candidateId}
            roundId={roundId}
            downloadData={{
              reportData,
              candidateDetails: reportData?.candidate_details,
              questions: reportData?.transcripts,
              summary: reportData?.summary,
            }}
          />
        </div>

        {/* Right Column: Report Details */}
        <div className="col-span-8">
          <Tabs defaultValue="summary" className="border rounded-lg p-4">
            <header className="flex justify-between w-full relative">
              <div className="flex justify-between gap-3 relative">
                {/* The w-full class has been removed from here */}
                <TabsList className="bg-transparent flex items-center">
                  <TabsTrigger
                    className="data-[state=active]:border-b-4 border-black rounded-none"
                    value="summary"
                  >
                    Summary
                  </TabsTrigger>
                  <TabsTrigger
                    className="data-[state=active]:border-b-4 border-black rounded-none"
                    value="transcription"
                  >
                    Call Transcription
                  </TabsTrigger>
                </TabsList>
              </div>
            </header>

            <main className="mt-4 ">
              <TabsContent value="summary">
                <Tab1 summary={reportData?.summary} />
              </TabsContent>

              <TabsContent value="transcription">
                <Tab2 data={reportData?.transcripts} />
              </TabsContent>
            </main>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Page;
