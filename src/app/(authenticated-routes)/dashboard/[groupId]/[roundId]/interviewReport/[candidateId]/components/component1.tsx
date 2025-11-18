import React, { useEffect, useRef, useState } from "react";
import Card from "./Card";
import summary from "@/assets/report/summary.svg";
import { ChevronDownIcon } from "lucide-react";
import { useOnScreen } from "@/hooks/useOnScreen";
import { getInterviewStrengths, getSkillsReviews } from "@/services/report";

export interface StrngthsWeaknesses {
  strengths: string[];
  areas_of_improvement: string[];
}

const Component1 = ({
  candidateId,
  roundId,
}: {
  candidateId: number;
  roundId: number;
}) => {
  const [showAiAnalysis, setShowAiAnalysis] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref, true);

  const [data, setData] = useState<StrngthsWeaknesses | null>(null);
  const [shortSummary, setShortSummary] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    console.log("isVisible:", isVisible, "hasFetched:", hasFetched, "loading:", loading);
    
    // Fixed condition: only fetch if visible, not fetched yet, and not currently loading
    if (isVisible && !hasFetched && !loading) {
      (async () => {
        try {
          setLoading(true);
          setHasError(false);
          
          // Fetch both interview strengths and skills data
          const [interviewData, skillsData] = await Promise.all([
            getInterviewStrengths(candidateId, roundId),
            getSkillsReviews(candidateId, roundId)
          ]);
          
          console.log("interviewData", interviewData);
          console.log("skillsData", skillsData);

          // Handle the API response properly - support both formats
          if (interviewData) {
            let processedData: StrngthsWeaknesses;
            
            // Check if the response has the new format with status and data fields
            if (interviewData.status === "success" && interviewData.data) {
              try {
                // Parse the JSON string in the data field
                processedData = JSON.parse(interviewData.data);
                console.log("Parsed new format data:", processedData);
              } catch (parseError) {
                console.error("Error parsing JSON data:", parseError);
                setHasError(true);
                processedData = { strengths: [], areas_of_improvement: [] };
              }
            } else if (interviewData.strengths || interviewData.areas_of_improvement) {
              // Handle the current direct format
              processedData = interviewData;
              console.log("Using current format data:", processedData);
            } else {
              // Fallback for unexpected format
              console.warn("Unexpected data format:", interviewData);
              setHasError(true);
              processedData = { strengths: [], areas_of_improvement: [] };
            }
            
            setData(processedData);
            console.log("Final processed data:", processedData);
          } else {
            // No data returned from API
            setHasError(true);
            setData({ strengths: [], areas_of_improvement: [] });
          }
          
          if (skillsData?.final_summary) {
            setShortSummary(skillsData.final_summary);
          }
        } catch (error) {
          console.error("Error fetching data:", error);
          // Set error state when API fails
          setHasError(true);
          setData({ strengths: [], areas_of_improvement: [] });
        } finally {
          setLoading(false);
          setHasFetched(true);
        }
      })();
    }
  }, [isVisible, candidateId, roundId, hasFetched, loading]);

  return (
    <div ref={ref}>
      <Card
        heading="Overall Summary"
        icon={summary}
        loading={loading}
      >
        <div className="flex gap-4">
          {hasError ? (
            <div className="w-full text-center py-8">
              <p className="text-gray-500 text-sm">Processing...</p>
            </div>
          ) : data !== null ? (
            <>
              <div className="border border-gray-300 p-4 rounded-lg flex flex-col gap-2 w-1/2">
                <h3 className="text-xl font-semibold text-[#737780] text-[16px]">
                  Strengths
                </h3>
                {data.strengths && data.strengths.length > 0 ? (
                  <ul className="list-disc px-4 text-[14px] flex flex-col gap-1">
                    {data.strengths.map((ele, idx) => (
                      <li key={idx}>{ele}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[14px] text-gray-500">No strengths data available</p>
                )}
              </div>
              <div className="border border-gray-300 p-4 rounded-lg flex flex-col gap-2 w-1/2">
                <h3 className="text-xl font-semibold text-[#737780] text-[16px]">
                  Areas for improvement
                </h3>
                {data.areas_of_improvement && data.areas_of_improvement.length > 0 ? (
                  <ul className="list-disc px-4 text-[14px] flex flex-col gap-1">
                    {data.areas_of_improvement.map((ele, idx) => (
                      <li key={idx}>{ele}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[14px] text-gray-500">No areas for improvement data available</p>
                )}
              </div>
            </>
          ) : (
            !loading && <h1>No data Available</h1>
          )}
        </div>
        
        <button
          onClick={() => setShowAiAnalysis((prev) => !prev)}
          className="mt-4 text-blue-500 text-[14px] font-semibold px-2 w-fit rounded-md flex items-center gap-2"
        >
          View Detailed AI Analysis <ChevronDownIcon />
        </button>
        
        {showAiAnalysis && (
          <div className="mt-2 p-4 border bg-[#FAFBFB] border-gray-300 rounded-md">
            <h4 className="text-md font-semibold">AI Analysis</h4>
            <p className="text-sm">
              {shortSummary || "No detailed analysis available at the moment."}
            </p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default Component1;
