"use client";
import React, { useRef, useState, useEffect } from "react";
import html2pdf from "html2pdf.js";
import Button from "@/components/Button/Button";
import {
  getCandidateDetails,
  getCheatingStatus,
  getCodingDetails,
  getInterviewStrengths,
  getPsychometrics,
  getSkillsReviews,
  getTranscripts,
} from "@/services/report";
import styles from "./candidatereport.module.css";
import { Download } from "lucide-react";

// Define baseCheatingChecks directly here
const baseCheatingChecks = [
  {
    id: "AI_PLAGIARISM",
    name: "AI Plagiarism",
    description: "Checks for AI-generated content in answers.",
  },
  {
    id: "COPY_PASTE",
    name: "Copy Paste",
    description: "Detects copy-paste activity during the interview.",
  },
  {
    id: "EXIT_FULLSCREEN",
    name: "Exit Full Screen",
    description: "Monitors if the candidate exits full-screen mode.",
  },
  {
    id: "LOOKING_AWAY",
    name: "Looking Away",
    description: "Detects if the candidate looks away from the screen.",
  },
  {
    id: "MULTIPLE_MONITORS",
    name: "Multiple Monitors",
    description: "Checks for the use of multiple monitors.",
  },
  {
    id: "MULTIPLE_PEOPLE",
    name: "Multiple People",
    description: "Detects the presence of other people.",
  },
  {
    id: "TAB_PROCTORING",
    name: "Tab Proctoring",
    description: "Monitors tab switching.",
  },
  {
    id: "NO_FACE",
    name: "No Face Detected",
    description: "Checks if a face is consistently detected.",
  },
];

export interface CheatingStaus {
  AI_PLAGIARISM: boolean;
  COPY_PASTE: boolean;
  EXIT_FULLSCREEN: boolean;
  EYE_GAZING: boolean;
  LOOKING_AWAY: boolean;
  LOOKING_AWAY_STARTED: boolean;
  LOOKING_AWAY_FINISHED: boolean;
  MULTIPLE_MONITORS: boolean;
  MULTIPLE_PEOPLE: boolean;
  TAB_PROCTORING: boolean;
  NO_FACE: boolean;
}

// Added type for skill to fix implicit 'any' error
interface Skill {
  skill_name?: string;
  score?: number;
}

interface PsychometricDisplayData {
  label: string;
  description: string;
  value: number;
  isPercentage: boolean;
  unit: string;
}

export default function CandidateReport({
  candidateId,
  roundId,
}: {
  candidateId: number;
  roundId: number;
}) {
  const reportRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);
  const [candidateDetails, setCandidateDetails] = useState<any>(null);
  const [interviewData, setInterviewData] = useState<any>(null);
  const [skillsData, setSkillsData] = useState<any>(null);
  const [codingData, setCodingData] = useState<any[]>([]);
  const [cheatingStatus, setCheatingStatus] = useState<CheatingStaus | null>(
    null
  );
  const [transcripts, setTranscripts] = useState<any[] | null>(null);
  const [psychometrics, setPsychometrics] = useState<PsychometricDisplayData[] | null>(null);

  const cheatingChecks = baseCheatingChecks;

  const getStatusDisplay = (
    item: any,
    cheatingStatus: CheatingStaus | null
  ) => {
    if (!cheatingStatus) {
      return {
        text: "No Data",
        className: "bg-stone-200 text-stone-700",
      };
    }

    if (item.id === "LOOKING_AWAY") {
      const { LOOKING_AWAY_STARTED, LOOKING_AWAY_FINISHED, LOOKING_AWAY } =
        cheatingStatus;
      if (LOOKING_AWAY_STARTED && !LOOKING_AWAY_FINISHED) {
        return {
          text: "Processing",
          className: "bg-yellow-100 text-yellow-700",
        };
      }
      if (LOOKING_AWAY_STARTED && LOOKING_AWAY_FINISHED) {
        return LOOKING_AWAY
          ? { text: "Detected", className: "bg-red-100 text-red-700" }
          : { text: "Not Detected", className: "bg-green-100 text-green-700" };
      }
    }

    const status = cheatingStatus[item.id as keyof CheatingStaus];
    if (status === true) {
      return { text: "Detected", className: "bg-red-100 text-red-700" };
    }
    if (status === false) {
      return { text: "Not Detected", className: "bg-green-100 text-green-700" };
    }

    return { text: "No Data", className: "bg-stone-200 text-stone-700" };
  };

  const fetchReportData = async () => {
    try {
      const [
        interviewRes,
        skillsRes,
        coding,
        cheatingRes,
        transcriptsRes,
        psychometricsRes,
        candidateRes,
      ] = await Promise.all([
        getInterviewStrengths(candidateId, roundId),
        getSkillsReviews(candidateId, roundId),
        getCodingDetails(candidateId, roundId),
        getCheatingStatus(candidateId, roundId),
        getTranscripts(candidateId, roundId),
        getPsychometrics(candidateId, roundId),
        getCandidateDetails(candidateId, roundId),
      ]);

      setCandidateDetails(candidateRes?.candidate_details);
      if (interviewRes) {
        setInterviewData({
          strengths: interviewRes.strengths || [],
          areas_of_improvement: interviewRes.areas_of_improvement || [],
        });
      }
      setSkillsData(skillsRes);
      setCheatingStatus(cheatingRes?.cheating_status ?? null);
      setTranscripts(transcriptsRes?.transcripts ?? null);

      // Parse and process psychometric data
      if (psychometricsRes?.psychometric_report) {
        try {
          const parsed = JSON.parse(psychometricsRes.psychometric_report);
          const summary = parsed.summary || {};
          const metrics = parsed.metrics || {};

          const psychometricData: PsychometricDisplayData[] = [];

          // Map confidence
          if (summary.confidence?.avg_confidence !== undefined) {
            psychometricData.push({
              label: "Confidence Level",
              description: "Measures self-assurance and certainty in responses",
              value: summary.confidence.avg_confidence,
              isPercentage: true,
              unit: '%'
            });
          }

          // Map enthusiasm
          if (summary.enthusiasm?.avg_enthusiasm !== undefined) {
            psychometricData.push({
              label: "Enthusiasm",
              description: "Shows energy and positive engagement during interview",
              value: summary.enthusiasm.avg_enthusiasm,
              isPercentage: true,
              unit: '%'
            });
          }

          // Map voice quality
          if (summary.composure_stress?.avg_composure !== undefined) {
            psychometricData.push({
              label: "Voice Quality",
              description: "Based on Jitter, Shimmer, HNR, and CPP indicating speech clarity",
              value: summary.composure_stress.avg_composure,
              isPercentage: true,
              unit: '%'
            });
          }

          // Map emotional stability
          if (summary.emotional_stability_trend?.avg_stability !== undefined) {
            psychometricData.push({
              label: "Emotional Stability",
              description: "Measures consistency in emotional responses and reactions",
              value: summary.emotional_stability_trend.avg_stability,
              isPercentage: true,
              unit: '%'
            });
          }

          // Map adaptability
          if (summary.adaptability?.avg_adaptability !== undefined) {
            psychometricData.push({
              label: "Adaptability",
              description: "Shows flexibility and ability to adjust to new situations",
              value: summary.adaptability.avg_adaptability,
              isPercentage: true,
              unit: '%'
            });
          }

          // Map audio quality (same as composure)
          if (summary.composure_stress?.avg_composure !== undefined) {
            psychometricData.push({
              label: "Stress",
              description: "Indicates composure and stress management under pressure",
              value: summary.composure_stress.avg_composure,
              isPercentage: true,
              unit: '%'
            });
          }

          // Calculate average WPM
          if (metrics.wpm && Array.isArray(metrics.wpm) && metrics.wpm.length > 0) {
            const avgWpm = metrics.wpm.reduce((sum: number, val: number) => sum + val, 0) / metrics.wpm.length;
            psychometricData.push({
              label: "Speaking Rate",
              description: "Words per minute indicating communication pace",
              value: avgWpm,
              isPercentage: false,
              unit: 'WPM'
            });
          }

          // // Calculate average pause rate
          // if (metrics.pause_rate && Array.isArray(metrics.pause_rate) && metrics.pause_rate.length > 0) {
          //   const avgPauseRate = metrics.pause_rate.reduce((sum: number, val: number) => sum + val, 0) / metrics.pause_rate.length;
          //   psychometricData.push({
          //     label: "Pause Frequency",
          //     description: "Number of pauses per minute in speech patterns",
          //     value: avgPauseRate,
          //     isPercentage: false,
          //     unit: 'per min'
          //   });
          // }

          // // Calculate average longest pause
          // if (metrics.longest_pause && Array.isArray(metrics.longest_pause) && metrics.longest_pause.length > 0) {
          //   const avgLongestPause = metrics.longest_pause.reduce((sum: number, val: number) => sum + val, 0) / metrics.longest_pause.length;
          //   psychometricData.push({
          //     label: "Longest Pause",
          //     description: "Duration of the longest silence in seconds",
          //     value: avgLongestPause,
          //     isPercentage: false,
          //     unit: 'seconds'
          //   });
          // }

          setPsychometrics(psychometricData);
        } catch (parseError) {
          console.error("Error parsing psychometric data:", parseError);
          setPsychometrics(null);
        }
      } else {
        setPsychometrics(null);
      }

      if (coding && coding?.coding_details?.length > 0) {
        const newCodingData = coding.coding_details.map((item: any) => {
          const qArray =
            item.question?.question?.question || item.question?.question || [];
          const titlePart = qArray.find((q: any) => q.type === "title");
          let status = "Unknown";
          if (item.status === "fail") status = "Failed";
          else if (item.status === "skip") status = "Skip";
          else if (item.status === "pass") status = "Pass";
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
        setCodingData([]);
      }
    } catch (error) {
      console.error("Failed to fetch report data:", error);
    } finally {
      setHasFetched(true);
    }
  };

  useEffect(() => {
    if (isDownloading && hasFetched && reportRef.current) {
      const element = reportRef.current;
      setTimeout(() => {
        html2pdf()
          .from(element)
          .set({
            margin: [0, 0, 0, 0],
            filename: `${candidateDetails?.name || "candidate"}_report.pdf`,
            image: { type: "jpeg", quality: 1.0 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: {
              orientation: "portrait",
              unit: "px",
              format: [element.offsetWidth, element.offsetHeight],
            },
          })
          .save()
          .finally(() => {
            setIsDownloading(false);
          });
      }, 500);
    }
  }, [isDownloading, hasFetched, candidateDetails]);

  const download = async () => {
    setIsDownloading(true);
    await fetchReportData();
  };

  const safeSkills = skillsData?.skills_based_reviews || [];
  const filteredSkills = safeSkills.filter((skill: Skill) => {
    const skillName = skill?.skill_name?.toLowerCase();
    return skillName !== "behavioural and general";
  });

  return (
    <div>
      <div className="relative w-full inline-block group">
        <div onClick={!isDownloading ? download : undefined}>
          <Button
            variant="cubic"
            disabled={isDownloading}
            className="relative peer active:bg-[#F8F8F8] active:left-[0.18rem] active:top-[0.18rem] overflow-visible py-3.5 border-blue-600 text-sm font-medium font-helvetica-neue leading-tight bg-white border text-blue-600 w-full disabled:cursor-not-allowed"
          >
            <span className="absolute inset-0 overflow-hidden">
              <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
            </span>
            {isDownloading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <span>Downloading...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <Download size={16} />
                <span>Download Report</span>
              </div>
            )}
          </Button>
          <button
            className="absolute inset-0 h-9 w-full peer-active:bg-white bg-blue-600 border border-blue-600 -z-10 rounded-lg shadow-lg top-[0.25rem] left-[0.25rem] group-hover:top-[0.313rem] group-hover:left-[0.313rem] disabled:opacity-50"
            id="shadow-button"
            disabled={isDownloading}
          ></button>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: "-9999px",
          top: 0,
          width: "900px",
          padding: "2rem",
          background: "#fff",
          zIndex: -1,
        }}
      >
        <div ref={reportRef} className={styles.body}>
          {hasFetched && candidateDetails && (
            <main className={styles.main}>
              {/* Profile Section */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                  border: "1px solid #ccc",
                  borderRadius: "12px",
                  background: "#fff",
                  padding: "1.5rem",
                  marginBottom: "1rem",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    paddingBottom: "0.5rem",
                    borderBottom: "1px solid #ccc",
                  }}
                >
                  <p
                    style={{
                      fontSize: "1.5rem",
                      fontWeight: "bold",
                      margin: 0,
                    }}
                  >
                    {candidateDetails.name}
                  </p>
                  <div
                    style={{
                      position: "relative",
                      width: "60px",
                      height: "60px",
                    }}
                  >
                    <svg
                      viewBox="0 0 60 60"
                      style={{ width: "60px", height: "60px" }}
                    >
                      <circle
                        cx="30"
                        cy="30"
                        r="25"
                        stroke="#E5E7EB"
                        strokeWidth="6"
                        fill="none"
                      />
                      <circle
                        cx="30"
                        cy="30"
                        r="25"
                        stroke="#2563EB"
                        strokeWidth="6"
                        fill="none"
                        strokeDasharray="157"
                        strokeDashoffset={
                          157 - (157 * (candidateDetails.score || 0)) / 100
                        }
                        strokeLinecap="round"
                      />
                      <text
                        x="50%"
                        y="50%"
                        style={{
                          fontSize: "1.1rem",
                          fill: "#152137",
                          fontWeight: "bold",
                          textAnchor: "middle",
                          dominantBaseline: "middle",
                        }}
                      >
                        {candidateDetails.score}
                      </text>
                    </svg>
                  </div>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "150px 1fr",
                    rowGap: "8px",
                    columnGap: "16px",
                    fontSize: "0.95rem",
                  }}
                >
                  <p style={{ margin: 0, fontWeight: "600" }}>Email</p>
                  <p style={{ margin: 0 }}>{candidateDetails.email}</p>
                  <p style={{ margin: 0, fontWeight: "600" }}>Test</p>
                  <p style={{ margin: 0 }}>{candidateDetails.test_name}</p>
                  <p style={{ margin: 0, fontWeight: "600" }}>Role</p>
                  <p style={{ margin: 0 }}>{candidateDetails.role_name}</p>
                  <p style={{ margin: 0, fontWeight: "600" }}>HR</p>
                  <p style={{ margin: 0 }}>{candidateDetails.invited_by}</p>
                  <p style={{ margin: 0, fontWeight: "600" }}>Sent Date</p>
                  <p style={{ margin: 0 }}>{candidateDetails.interview_sent}</p>
                  <p style={{ margin: 0, fontWeight: "600" }}>Complete Date</p>
                  <p style={{ margin: 0 }}>
                    {candidateDetails.interview_completed}
                  </p>
                  <p style={{ margin: 0, fontWeight: "600" }}>Time Taken</p>
                  <p style={{ margin: 0 }}>{candidateDetails.time_taken}</p>
                  <p style={{ margin: 0, fontWeight: "600" }}>Experience</p>
                  <p style={{ margin: 0 }}>
                    {candidateDetails.work_experience}
                  </p>
                </div>
              </div>

              {/* Overall Summary */}
              <div className={styles.card} style={{ marginBottom: "1rem" }}>
                <h1>Overall Summary</h1>
                <div className={styles.summaryContainer}>
                  <div className={styles.summaryBox}>
                    <h3 style={{ fontWeight: "bold" }}>Strengths</h3>
                    <ul className={styles.summaryPoints}>
                      {interviewData?.strengths?.length > 0
                        ? interviewData.strengths.map(
                          (ele: string, idx: number) => (
                            <li key={idx}>{ele}</li>
                          )
                        )
                        : "No data on strengths"}
                    </ul>
                  </div>
                  <div className={styles.summaryBox}>
                    <h3 style={{ fontWeight: "bold" }}>
                      Areas for Improvements
                    </h3>
                    <ul className={styles.summaryPoints}>
                      {interviewData?.areas_of_improvement?.length > 0
                        ? interviewData.areas_of_improvement.map(
                          (ele: string, idx: number) => (
                            <li key={idx}>{ele}</li>
                          )
                        )
                        : "No data on areas of improvement"}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Performance Analysis */}
              <div className={styles.card} style={{ marginBottom: "1rem" }}>
                <h1>Performance Analysis</h1>
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    fontSize: "0.9rem",
                    marginTop: "0.5rem",
                  }}
                >
                  <thead>
                    <tr>
                      <th
                        style={{
                          border: "none",
                          padding: "0.75rem 0.5rem",
                          textAlign: "left",
                          color: "#75777a",
                        }}
                      >
                        No
                      </th>
                      <th
                        style={{
                          border: "none",
                          padding: "0.75rem 0.5rem",
                          textAlign: "left",
                          color: "#75777a",
                        }}
                      >
                        Skill
                      </th>
                      <th
                        style={{
                          border: "none",
                          padding: "0.75rem 0.5rem",
                          textAlign: "left",
                          color: "#75777a",
                        }}
                      >
                        Percentage
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSkills.map((ele: any, idx: number) => (
                      <tr key={idx}>
                        <td
                          style={{ border: "none", padding: "0.75rem 0.5rem" }}
                        >
                          {idx + 1}
                        </td>
                        <td
                          style={{ border: "none", padding: "0.75rem 0.5rem" }}
                        >
                          {ele?.skill_name}
                          <div style={{ fontSize: "10px", color: "#666" }}>
                            {(() => {
                              const diff =
                                typeof ele?.difficulty_level === "number"
                                  ? ele.difficulty_level
                                  : null;
                              if (diff === null)
                                return ele?.level?.toUpperCase() || "Beginner";
                              if (diff >= 0 && diff <= 3) return "Beginner";
                              if (diff >= 4 && diff <= 6) return "Intermediate";
                              if (diff >= 7 && diff <= 10) return "Advanced";
                              return ele?.level?.toUpperCase() || "Beginner";
                            })()}
                          </div>
                        </td>
                        <td
                          style={{ border: "none", padding: "0.75rem 0.5rem" }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                            }}
                          >
                            <span>{ele?.score}%</span>
                            <div
                              style={{
                                background: "#eee",
                                height: "6px",
                                borderRadius: "5px",
                                flex: 1,
                              }}
                            >
                              <div
                                style={{
                                  background: "#2563eb",
                                  height: "6px",
                                  borderRadius: "5px",
                                  width: `${ele?.score || 0}%`,
                                }}
                              />
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Coding Round */}
              {codingData.length > 0 && (
                <div className={styles.card} style={{ marginBottom: "1rem" }}>
                  <h1>Coding Round</h1>
                  {codingData.map((ele: any, idx: any) => (
                    <div
                      className={styles.codingItem}
                      key={idx}
                      style={{ marginBottom: "15px" }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <span>{ele.question}</span>
                        <span
                          className={`${styles.badge} ${ele.status === "Failed" ? styles.red : styles.green
                            }`}
                        >
                          {ele.status}
                        </span>
                      </div>
                      <pre
                        style={{
                          background: "#f5f5f5",
                          fontSize: "10px",
                          padding: "0.75rem",
                          marginTop: "0.5rem",
                          borderLeft:
                            ele.status === "Failed"
                              ? "5px solid red"
                              : "5px solid green",
                          whiteSpace: "pre-wrap",
                          wordWrap: "break-word",
                          overflowX: "auto",
                        }}
                      >
                        {ele.source_code}
                      </pre>
                    </div>
                  ))}
                </div>
              )}

              {/* Proctoring Analysis */}
              <div
                style={{
                  border: "1px solid #ccc",
                  borderRadius: "12px",
                  padding: "1.5rem",
                  marginBottom: "1rem",
                }}
              >
                <h1
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 600,
                    margin: "0 0 0.5rem",
                    paddingBottom: "0.25rem",
                    position: "relative",
                  }}
                >
                  Proctoring Analysis
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      bottom: 0,
                      width: "40px",
                      height: "2px",
                      background: "#2563eb",
                    }}
                  />
                </h1>
                <p
                  style={{
                    fontWeight: 600,
                    color: "#000",
                    fontSize: "14px",
                    marginBottom: "1rem",
                  }}
                >
                  Cheating Detection Results
                </p>
                {cheatingChecks.map((ele: any, idx: any) => {
                  const statusDisplay = getStatusDisplay(ele, cheatingStatus);
                  return (
                    <div
                      key={idx}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "10px",
                      }}
                    >
                      <div
                        style={{
                          margin: "10px 0",
                          display: "flex",
                          flexDirection: "column",
                          gap: "7px",
                        }}
                      >
                        <h2
                          style={{
                            fontSize: "16px",
                            fontWeight: 500,
                            margin: 0,
                          }}
                        >
                          {ele.name}
                        </h2>
                        <p
                          style={{ margin: 0, fontSize: "10px", color: "#666" }}
                        >
                          {ele.description}
                        </p>
                      </div>
                      <span
                        className={`${styles.badge} ${statusDisplay.className}`}
                      >
                        {statusDisplay.text}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Transcript */}
              {transcripts && transcripts.length > 0 && (
                <div className={styles.card} style={{ marginBottom: "1rem" }}>
                  <h1>Transcript</h1>
                  {transcripts.map((ele: any, idx: any) => (
                    <div
                      key={idx}
                      className={styles.transcriptItem}
                      style={{ marginBottom: "1rem" }}
                    >
                      <span className={styles.pill}>{ele.skill}</span>
                      <h3 style={{ fontWeight: "bold" }}>
                        {idx + 1}. {ele.question}
                      </h3>
                      <p>
                        <span></span> {ele.answer}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Psychometric Analysis */}
              <div className={styles.card} style={{ marginBottom: "1rem" }}>
                <h1>Psychometric Analysis</h1>
                {!psychometrics ? (
                  <p>Processing...</p>
                ) : (
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      fontSize: "0.9rem",
                      marginTop: "0.5rem",
                      tableLayout: "fixed",
                    }}
                  >
                    <colgroup>
                      <col style={{ width: "10%" }} />
                      <col style={{ width: "50%" }} />
                      <col style={{ width: "40%" }} />
                    </colgroup>
                    <thead>
                      <tr>
                        <th
                          style={{
                            border: "none",
                            padding: "0.75rem 0.5rem",
                            textAlign: "left",
                            color: "#75777a",
                          }}
                        >
                          No
                        </th>
                        <th
                          style={{
                            border: "none",
                            padding: "0.75rem 0.5rem",
                            textAlign: "left",
                            color: "#75777a",
                          }}
                        >
                          Skill
                        </th>
                        <th
                          style={{
                            border: "none",
                            padding: "0.75rem 0.5rem",
                            textAlign: "left",
                            color: "#75777a",
                          }}
                        >
                          Value
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {psychometrics.map((ele: PsychometricDisplayData, idx: number) => (
                        <tr key={idx}>
                          <td
                            style={{
                              border: "none",
                              padding: "0.75rem 0.5rem",
                            }}
                          >
                            {idx + 1}
                          </td>
                          <td
                            style={{
                              border: "none",
                              padding: "0.75rem 0.5rem",
                            }}
                          >
                            {ele.label}
                            <div style={{ fontSize: "10px", color: "#666" }}>
                              {ele.description}
                            </div>
                          </td>
                          <td
                            style={{
                              border: "none",
                              padding: "0.75rem 0.5rem",
                            }}
                          >
                            {ele.isPercentage ? (
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "8px",
                                }}
                              >
                                <span>{ele.value.toFixed(2)}%</span>
                                <div
                                  style={{
                                    background: "#eee",
                                    height: "6px",
                                    borderRadius: "5px",
                                    flex: 1,
                                  }}
                                >
                                  <div
                                    style={{
                                      background: "#2563eb",
                                      height: "6px",
                                      borderRadius: "5px",
                                      width: `${Math.min(100, ele.value)}%`,
                                    }}
                                  />
                                </div>
                              </div>
                            ) : (
                              <span>
                                {ele.value.toFixed(2)} {ele.unit}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </main>
          )}
        </div>
      </div>
    </div>
  );
}