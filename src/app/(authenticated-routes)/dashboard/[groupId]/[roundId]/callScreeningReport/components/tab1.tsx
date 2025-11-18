import React from "react";

interface SummaryTabProps {
  summary?: string;
}

const Tab1: React.FC<SummaryTabProps> = ({ summary }) => {
  // Display a message if the summary is not available
  if (!summary || summary.trim().length === 0) {
    return <div className="p-4 text-gray-500">Summary not available.</div>;
  }

  // Render the summary, splitting by newlines to create paragraphs
  return (
    <div className="p-2">
      {summary.split("\n").map((paragraph, index) => (
        <p key={index} className="text-gray-600 text-[0.9rem] mb-4 leading-relaxed">
          {paragraph}
        </p>
      ))}
    </div>
  );
};

export default Tab1;