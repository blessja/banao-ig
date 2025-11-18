import React, { useEffect, useRef, useState } from "react";
import Card from "./Card";
import analysis from "@/assets/report/analysis.svg";
import Tabel from "./tabel";
import MyRadarChart from "./RadarChart";
import { PsychometricsData } from "../page";
import { useOnScreen } from "@/hooks/useOnScreen";
import { getPsychometrics } from "@/services/report";

// Mapping from JSON field names to user-friendly labels and descriptions
const psychometricMapping: Record<string, { label: string; description: string; isPercentage: boolean; unit?: string }> = {
  avg_confidence: {
    label: "Confidence Level",
    description: "Measures self-assurance and certainty in responses",
    isPercentage: true
  },
  avg_enthusiasm: {
    label: "Enthusiasm",
    description: "Shows energy and positive engagement during interview",
    isPercentage: true
  },
  avg_composure: {
    label: "Voice Quality",
    description: "Based on Jitter, Shimmer and HNR indicating speech clarity",
    isPercentage: true
  },
  avg_stability: {
    label: "Emotional Stability",
    description: "Measures consistency in emotional responses and reactions",
    isPercentage: true
  },
  avg_adaptability: {
    label: "Adaptability",
    description: "Shows flexibility and ability to adjust to new situations",
    isPercentage: true
  },
  audio_quality: {
    label: "Stress",
    description: "Indicates composure and stress management under pressure",
    isPercentage: true
  },
  wpm: {
    label: "Speaking Rate",
    description: "Words per minute indicating communication pace",
    isPercentage: false,
    unit: "WPM"
  },
  // pause_rate: {
  //   label: "Pause Frequency",
  //   description: "Number of pauses per minute in speech patterns",
  //   isPercentage: false,
  //   unit: "per min"
  // },
  // longest_pause: {
  //   label: "Longest Pause",
  //   description: "Duration of the longest silence in seconds",
  //   isPercentage: false,
  //   unit: "seconds"
  // }
};

const Component5 = ({
  candidateId,
  roundId,
}: {
  candidateId: number;
  roundId: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref, true);
  const [psychometrics, setPsychometrics] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    console.log(isVisible, psychometrics);

    if (isVisible && psychometrics.length === 0 && !loading && !hasFetched) {
      (async () => {
        setLoading(true);
        setHasError(false);
        try {
          const psychometrics = await getPsychometrics(candidateId, roundId);
          console.log("psychometrics", psychometrics);
          
          // Check if the status is processing
          if (psychometrics?.status === "processing") {
            setIsProcessing(true);
            setHasError(false);
            setPsychometrics([]);
          } else if (psychometrics?.psychometric_report) {
            setIsProcessing(false);
            setHasError(false);
            try {
              const parsed = JSON.parse(psychometrics.psychometric_report);
              console.log("parsed", parsed);

              // Extract summary data with average fields
              const summary = parsed.summary || {};
              const metrics = parsed.metrics || {};
              
              // Create radar data from summary averages
              const radarData: PsychometricsData[] = [];
              
              // Map confidence
              if (summary.confidence?.avg_confidence !== undefined) {
                radarData.push({
                  subject: psychometricMapping.avg_confidence.label,
                  value: summary.confidence.avg_confidence,
                  description: psychometricMapping.avg_confidence.description,
                  isPercentage: true,
                  unit: '%'
                });
              }
              
              // Map enthusiasm
              if (summary.enthusiasm?.avg_enthusiasm !== undefined) {
                radarData.push({
                  subject: psychometricMapping.avg_enthusiasm.label,
                  value: summary.enthusiasm.avg_enthusiasm,
                  description: psychometricMapping.avg_enthusiasm.description,
                  isPercentage: true,
                  unit: '%'
                });
              }
              
              // Map composure_stress as Voice Quality
              if (summary.composure_stress?.avg_composure !== undefined) {
                radarData.push({
                  subject: psychometricMapping.avg_composure.label,
                  value: summary.composure_stress.avg_composure,
                  description: psychometricMapping.avg_composure.description,
                  isPercentage: true,
                  unit: '%'
                });
              }
              
              // Map emotional stability
              if (summary.emotional_stability_trend?.avg_stability !== undefined) {
                radarData.push({
                  subject: psychometricMapping.avg_stability.label,
                  value: summary.emotional_stability_trend.avg_stability,
                  description: psychometricMapping.avg_stability.description,
                  isPercentage: true,
                  unit: '%'
                });
              }
              
              // Map adaptability
              if (summary.adaptability?.avg_adaptability !== undefined) {
                radarData.push({
                  subject: psychometricMapping.avg_adaptability.label,
                  value: summary.adaptability.avg_adaptability,
                  description: psychometricMapping.avg_adaptability.description,
                  isPercentage: true,
                  unit: '%'
                });
              }
              
              // Map audio quality (same as avg_composure)
              if (summary.composure_stress?.avg_composure !== undefined) {
                radarData.push({
                  subject: psychometricMapping.audio_quality.label,
                  value: summary.composure_stress.avg_composure,
                  description: psychometricMapping.audio_quality.description,
                  isPercentage: true,
                  unit: '%'
                });
              }
              
              // Add metrics: calculate average for wpm, pause_rate, longest_pause
              if (metrics.wpm && Array.isArray(metrics.wpm) && metrics.wpm.length > 0) {
                const avgWpm = metrics.wpm.reduce((sum: number, val: number) => sum + val, 0) / metrics.wpm.length;
                radarData.push({
                  subject: psychometricMapping.wpm.label,
                  value: avgWpm,
                  description: psychometricMapping.wpm.description,
                  isPercentage: false,
                  unit: psychometricMapping.wpm.unit
                });
              }
              
              // if (metrics.pause_rate && Array.isArray(metrics.pause_rate) && metrics.pause_rate.length > 0) {
              //   const avgPauseRate = metrics.pause_rate.reduce((sum: number, val: number) => sum + val, 0) / metrics.pause_rate.length;
              //   radarData.push({
              //     subject: psychometricMapping.pause_rate.label,
              //     value: avgPauseRate,
              //     description: psychometricMapping.pause_rate.description,
              //     isPercentage: false,
              //     unit: psychometricMapping.pause_rate.unit
              //   });
              // }
              
              // if (metrics.longest_pause && Array.isArray(metrics.longest_pause) && metrics.longest_pause.length > 0) {
              //   const avgLongestPause = metrics.longest_pause.reduce((sum: number, val: number) => sum + val, 0) / metrics.longest_pause.length;
              //   radarData.push({
              //     subject: psychometricMapping.longest_pause.label,
              //     value: avgLongestPause,
              //     description: psychometricMapping.longest_pause.description,
              //     isPercentage: false,
              //     unit: psychometricMapping.longest_pause.unit
              //   });
              // }

              console.log("radar data:", radarData);
              setPsychometrics(radarData);
            } catch (parseError) {
              console.error("Error parsing psychometric data:", parseError);
              setHasError(true);
              setPsychometrics([]);
            }
          } else {
            // No data or unexpected format
            setIsProcessing(false);
            setHasError(true);
            setPsychometrics([]);
          }
          setHasFetched(true);
        } catch (error) {
          console.log("error on fetching psychometrics", error);
          setIsProcessing(false);
          setHasError(true);
          setPsychometrics([]);
        } finally {
          setLoading(false);
        }
      })();
    }
  }, [isVisible, candidateId, roundId]);
  
  return (
    <div ref={ref}>
      <Card
        heading="Psychometric Analysis"
        icon={analysis}
        loading={loading || !hasFetched}
      >
        {psychometrics.length > 0 && <MyRadarChart radarData={psychometrics} />}
        <div className="overflow-x-auto">
          <table className="min-w-full border-gray-300">
            <thead className="text-left w-full text-[14px] font-semibold text-[#737780]">
              <tr>
                {["No", "Skill", "Value"].map((heading, idx) => (
                  <th
                    key={idx}
                    className={`px-4 py-2 ${idx == 0 ? "w-1/12" : "w-5/12"}`}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {psychometrics.map((skill, idx) => (
                <tr key={idx + 1} className="">
                  <td className="px-4 py-2">{idx + 1}</td>
                  <td className="px-4 py-2">
                    <span className="flex flex-col">
                      {skill.subject}
                      <span className="text-[10px] text-gray-400">
                        {skill.description}
                      </span>
                    </span>
                  </td>
                  <td className="px-4 py-2 flex gap-2 items-center">
                    {skill.isPercentage ? (
                      <>
                        <div className="w-full rounded-full h-2 bg-gray-200">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${Math.min(skill.value, 100)}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600">
                          {skill.value.toFixed(2)}%
                        </span>
                      </>
                    ) : (
                      <span className="text-sm text-gray-600">
                        {skill.value.toFixed(2)} {skill.unit}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {isProcessing && (
            <h2 className="text-xl md:text-2xl font-semibold text-blue-500 text-center my-10">
              ⏳ Processing...
            </h2>
          )}
          {hasError && !isProcessing && (
            <h2 className="text-xl md:text-2xl font-semibold text-gray-500 text-center my-10">
              ⏳ Processing...
            </h2>
          )}
          {!isProcessing && !hasError && psychometrics.length == 0 && (
            <h2 className="text-xl md:text-2xl font-semibold text-gray-500 text-center my-10">
              🚫 No Data Available
            </h2>
          )}
        </div>
      </Card>
    </div>
  );
};

export default Component5;