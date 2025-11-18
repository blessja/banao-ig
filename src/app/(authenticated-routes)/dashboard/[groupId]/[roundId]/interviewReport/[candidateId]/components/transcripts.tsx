import React, { useEffect, useRef, useState } from "react";
import Card from "./Card";
import summary from "@/assets/report/summary.svg";
import { ChevronDownIcon, ChevronUp } from "lucide-react";
import { useOnScreen } from "@/hooks/useOnScreen";
import { getTranscripts } from "@/services/report";
import subtitles from "@/assets/report/subtitles.svg";

export interface Transcripts {
  question: string;
  answer: string;
  skill: string;
  duration: number;
}

const Transcripts = ({
  candidateId,
  roundId,
}: {
  candidateId: number;
  roundId: number;
}) => {
  const [showMoreTranscript, setshowMoreTranscript] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref, true);

  const [data, setData] = useState<Transcripts[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    console.log(isVisible, data, loading);
    if (isVisible && data.length === 0 && !loading && !hasFetched) {
      (async () => {
        setLoading(true);
        const transcripts = await getTranscripts(candidateId, roundId);
        if (transcripts) setData(transcripts?.transcripts);
        console.log("transcripts:", transcripts);
        setLoading(false);
        setHasFetched(true);
      })();
    }
  }, [isVisible, candidateId, roundId]);

  return (
    <div ref={ref}>
      <Card
        heading="Transcript"
        icon={subtitles}
        loading={loading || !hasFetched}
      >
        <div className="flex gap-4">
          {data.length !== 0 ? (
            <div className="flex flex-col gap-6 w-full">
              {data
                .slice(0, showMoreTranscript ? data.length : 2)
                .map((item, index) => (
                  <div key={index} className="border-b pb-6 last:border-0 last:pb-0">
                    {item.skill && (
                      <div className="mb-3">
                        <div className="h-7 px-3 py-1.5 bg-indigo-50 rounded-full outline outline-1 outline-offset-[-1px] outline-indigo-300 inline-flex justify-center items-center gap-2.5 w-fit">
                          <div className="text-purple-700 text-xs font-semibold font-['Inter'] leading-tight tracking-wide">
                            {item.skill}
                          </div>
                        </div>
                      </div>
                    )}
                    <h3 className="font-semibold text-base mb-3 text-gray-900 leading-relaxed">
                      <span className="text-indigo-600 mr-2">{index + 1}.</span>
                      {item.question}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed pl-6">
                      {item.answer}
                    </p>
                  </div>
                ))}
            </div>
          ) : (
            <div className="w-full text-center py-8">
              <p className="text-gray-400 text-sm">No transcripts available</p>
            </div>
          )}
        </div>
        {data.length > 2 && (
          <button
            onClick={() => setshowMoreTranscript((prev) => !prev)}
            className="mt-6 text-blue-600 hover:text-blue-700 text-sm font-semibold px-4 py-2 w-fit rounded-lg flex items-center gap-2 transition-colors hover:bg-blue-50"
          >
            {showMoreTranscript ? (
              <>
                View less transcripts <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                View all transcripts ({data.length}) <ChevronDownIcon className="w-4 h-4" />
              </>
            )}
          </button>
        )}
      </Card>
    </div>
  );
};

export default Transcripts;