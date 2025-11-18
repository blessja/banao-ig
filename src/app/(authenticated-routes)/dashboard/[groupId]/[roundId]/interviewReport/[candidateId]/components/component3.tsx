"use client";

import code from "@/assets/report/code.svg";
import Card from "./Card";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useOnScreen } from "@/hooks/useOnScreen";
import { getCodingDetails } from "@/services/report";

const Component3 = ({
  candidateId,
  roundId,
}: {
  candidateId: number;
  roundId: number;
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref, true);
  const [codingData, setCodingData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    console.log(isVisible, codingData);

    if (isVisible && codingData.length === 0 && !loading && !hasFetched) {
      (async () => {
        setLoading(true);

        try {
          const coding = await getCodingDetails(candidateId, roundId);

          // Check if coding details exist and are not null
          if (coding && coding.coding_details && coding.coding_details.length > 0) {
            const newCodingData = coding.coding_details.map((item: any) => {
              // normalize: handle both shapes
              const qArray =
                "question" in item.question.question
                  ? item.question.question.question // extra nested
                  : item.question.question; // direct array

              const titlePart = qArray.find((q: any) => q.type === "title");

              // Handle all three possible statuses
              let status = "Unknown";
              if (item.status === "fail") {
                status = "Failed";
              } else if (item.status === "skip") {
                status = "Skip";
              } else if (item.status === "pass") {
                status = "Pass";
              }

              return {
                source_code: atob(item.source_code),
                status: status,
                question: titlePart?.value ?? "Untitled",
                total_test_cases: item.total_test_cases || 0,
                passed_test_cases: item.passed_test_cases || 0,
              };
            });

            setCodingData(newCodingData);
          } else {
            // Set empty array if no coding details
            setCodingData([]);
          }
          setHasFetched(true);
        } catch (error) {
          console.log("error fetching coding data", error);
          setCodingData([]);
        } finally {
          setLoading(false);
        }
      })();
    }
  }, [isVisible, candidateId, roundId]);
  const summary = useMemo(() => {
    const passed = codingData.filter((c) => c.status === "Pass").length;
    const failed = codingData.filter((c) => c.status === "Failed").length;
    const skipped = codingData.filter((c) => c.status === "Skip").length;
    return { passed, failed, skipped };
  }, [codingData]);

  // Don't render the section if no coding data exists after fetching
  if (hasFetched && codingData.length === 0) {
    return null;
  }

  return (
    <div ref={ref}>
      <Card
        loading={loading || !hasFetched}
        heading="Coding Round"
        icon={code}
        info={
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between p-2 border-b border-gray-300">
              <span>Passed</span>
              <span>{summary.passed}</span>
            </div>
            <div className="flex items-center justify-between p-2 border-b border-gray-300">
              <span>Failed</span>
              <span>{summary.failed}</span>
            </div>
            <div className="flex items-center justify-between p-2">
              <span>Skipped</span>
              <span>{summary.skipped}</span>
            </div>
          </div>
        }
      >
        {codingData?.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="border-b border-gray-300 py-2 cursor-pointer last:border-0"
            >
              {/* Header  */}
              <div
                className="flex items-center justify-between py-2"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
              >
                <span className="font-medium flex gap-2">
                  <span>{item.question}</span>
                  <span
                    className={`px-4 py-1 rounded-lg text-xs font-semibold ${
                      item.status === "Pass"
                        ? "bg-green-100 text-green-700"
                        : item.status === "Failed"
                        ? "bg-red-100 text-red-700"
                        : item.status === "Skip"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </span>

                <div className="flex items-center gap-3">
                  {isOpen ? (
                    <ChevronUp size={18} className="text-gray-500" />
                  ) : (
                    <ChevronDown size={18} className="text-gray-500" />
                  )}
                </div>
              </div>

              {/* Code Section */}
              {isOpen && (
                <div
                  className={`bg-gray-50 p-3 rounded-tr-lg rounded-br-lg border-l-[3px] text-sm font-mono whitespace-pre overflow-x-auto ${
                    item.status === "Pass"
                      ? "border-green-500"
                      : item.status === "Failed"
                      ? "border-red-500"
                      : item.status === "Skip"
                      ? "border-yellow-500"
                      : "border-gray-500"
                  }`}
                >
                  {item.source_code}
                </div>
              )}
            </div>
          );
        })}
        {codingData?.length == 0 && (
          <h2 className="text-xl md:text-2xl font-semibold text-gray-500 text-center my-10">
            🚫 No Data Available
          </h2>
        )}
      </Card>
    </div>
  );
};

export default Component3;
