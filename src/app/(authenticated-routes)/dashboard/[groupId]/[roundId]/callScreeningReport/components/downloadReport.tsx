"use client";
import { useRef, useState } from "react";
import html2pdf from "html2pdf.js";
import { Download } from "lucide-react";
import Button from "@/components/Button/Button";
import { Separator } from "@/components/ui/separator";

interface PageProps {
  reportData?: any;
  candidateDetails?: any;
  questions?: any[];
  summary?: string;
}

// fake data for testing
// const questions = [
//   {
//     question: "Tell me about yourself and your background.",
//     answer:
//       "I’m a software engineer with 3 years of experience specializing in full-stack development using the MERN stack. I’ve worked on scalable web applications and have a keen interest in AI integrations.",
//   },
//   {
//     question:
//       "Can you explain the difference between supervised and unsupervised learning?",
//     answer:
//       "Supervised learning uses labeled data to train models for prediction, while unsupervised learning finds hidden patterns in unlabeled data, such as clustering or dimensionality reduction.",
//   },
//   {
//     question: "What was the biggest challenge you faced in your last project?",
//     answer:
//       "Integrating real-time analytics without impacting performance. I optimized database queries and implemented caching, which improved response time by 40%.",
//   },
//   {
//     question: "How do you ensure code quality and maintainability?",
//     answer:
//       "I follow clean code principles, use TypeScript for type safety, perform regular code reviews, and maintain high test coverage with automated tests.",
//   },
//   {
//     question: "Where do you see yourself in the next few years?",
//     answer:
//       "I see myself leading a small engineering team, focusing on AI-driven applications, and contributing to open-source projects that make developer tools smarter and faster.",
//   },
// ];

// const candidateDetails = {
//   name: "John Doe",
//   email: "john.doe@example.com",
//   test_name: "AI Call Screening Test",
//   role_name: "Software Engineer",
//   invited_by: "Jane Smith (HR Manager)",
//   interview_sent: "2025-10-10",
//   interview_completed: "2025-10-12",
//   time_taken: "45 minutes",
//   work_experience: "3 years",
//   score: 85,
// };

// const summary =
//   "Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem labore maiores ex temporibus? Officiis, placeat. Voluptatem soluta nisi et incidunt deserunt! Nobis ea iste dolorum cupiditate ad, suscipit quasi doloribus.";

const DownloadReportAi = ({
  reportData = {},
  candidateDetails = {},
  questions = [],
  summary = "",
}: PageProps) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  // PDF Download Handler
  const handleDownload = () => {
    if (!reportRef.current) return;
    setIsDownloading(true);

    const element = reportRef.current;
    const fileName = `${
      candidateDetails?.name || "candidate"
    }_call_screening_report.pdf`;

    setTimeout(() => {
      html2pdf()
        .from(element)
        .set({
          margin: [0, 0, 0, 0],
          filename: fileName,
          image: { type: "jpeg", quality: 1.0 },
          html2canvas: { scale: 2, useCORS: true },
          jsPDF: {
            orientation: "portrait",
            unit: "px",
            format: [element.offsetWidth, element.offsetHeight],
          },
        })
        .save()
        .finally(() => setIsDownloading(false));
    }, 300);
  };

  // Safe fallbacks for candidateDetails fields
  const safeDetails = {
    name: candidateDetails?.name || "N/A",
    email: candidateDetails?.email || "N/A",
    test_name: candidateDetails?.test_name || "N/A",
    role_name: candidateDetails?.role_name || "N/A",
    invited_by: candidateDetails?.invited_by || "N/A",
    interview_sent: candidateDetails?.interview_sent || "N/A",
    interview_completed: candidateDetails?.interview_completed || "N/A",
    time_taken: candidateDetails?.time_taken || "N/A",
    work_experience: candidateDetails?.work_experience || "N/A",
    score:
      typeof candidateDetails?.score === "number" ? candidateDetails.score : 0,
  };

  return (
    <div className="relative">
      {/* Download Button */}
      {/* <div className="w-fit">
        <Button
          variant="cubic"
          onClick={handleDownload}
          disabled={isDownloading}
          className="flex items-center w-fit ml-auto gap-2 border border-blue-600 text-blue-600 bg-white hover:bg-blue-50"
        >
          <Download size={16} />
          {isDownloading ? "Downloading..." : "Download"}
        </Button>
      </div> */}
      <div className="relative w-full inline-block group">
        <div onClick={!isDownloading ? handleDownload : undefined}>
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

      {/* Report Content */}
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
        <div>
          <div
            ref={reportRef}
            className="bg-white p-8 px-20"
            style={{
              position: "relative",
              width: "100%",
            }}
          >
            <main className="flex flex-col gap-5 mx-auto">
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
                    {safeDetails.name}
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
                        strokeDashoffset={157 - (157 * safeDetails.score) / 100}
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
                        {safeDetails.score}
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
                  <p style={{ margin: 0 }}>{safeDetails.email}</p>
                  <p style={{ margin: 0, fontWeight: "600" }}>Test</p>
                  <p style={{ margin: 0 }}>{safeDetails.test_name}</p>
                  <p style={{ margin: 0, fontWeight: "600" }}>Role</p>
                  <p style={{ margin: 0 }}>{safeDetails.role_name}</p>
                  <p style={{ margin: 0, fontWeight: "600" }}>HR</p>
                  <p style={{ margin: 0 }}>{safeDetails.invited_by}</p>
                  <p style={{ margin: 0, fontWeight: "600" }}>Sent Date</p>
                  <p style={{ margin: 0 }}>{safeDetails.interview_sent}</p>
                  <p style={{ margin: 0, fontWeight: "600" }}>Complete Date</p>
                  <p style={{ margin: 0 }}>{safeDetails.interview_completed}</p>

                  <p style={{ margin: 0, fontWeight: "600" }}>Experience</p>
                  <p style={{ margin: 0 }}>{safeDetails.work_experience}</p>
                </div>
              </div>

              {/* Summary */}
              <div className="p-2 space-y-6">
                <h1 className="text-xl font-semibold mb-3">Summary</h1>
                {summary ? (
                  <div className="p-2">
                    {summary
                      .split("\n")
                      .filter((p) => p.trim().length > 0)
                      .map((paragraph, index) => (
                        <p
                          key={index}
                          className="text-gray-600 text-[0.9rem] mb-4 leading-relaxed"
                        >
                          {paragraph}
                        </p>
                      ))}
                  </div>
                ) : (
                  <p className="text-gray-400 italic px-2">
                    No summary available.
                  </p>
                )}
              </div>
              <Separator />

              {/* Call Transcription */}
              <div className="p-2 space-y-6">
                <h2 className="text-xl font-semibold mb-3">
                  Call Transcription
                </h2>

                {Array.isArray(questions) && questions.length > 0 ? (
                  questions.map((item, index) => (
                    <div key={index}>
                      <div className="flex items-start gap-3 mb-2">
                        <p className="font-bold text-gray-800">Q{index + 1}:</p>
                        <p className="font-semibold text-gray-800">
                          {item?.question || "Question not available"}
                        </p>
                      </div>
                      <div className="flex items-start gap-3 pl-3">
                        <p className="font-semibold text-gray-500">A:</p>
                        <p className="text-gray-600">
                          {item?.answer || "No answer provided."}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-400 italic">
                    No transcription data available.
                  </p>
                )}
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DownloadReportAi;
