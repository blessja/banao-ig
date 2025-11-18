import React from "react";

interface Transcript {
  question: string;
  answer: string;
}

interface TranscriptionTabProps {
  data: Transcript[] | null | undefined;
}

const Tab2: React.FC<TranscriptionTabProps> = ({ data }) => {
  // Display a message if transcription data is not available
  if (!data || data.length === 0) {
    return <div className="p-4 text-gray-500">No transcription data available.</div>;
  }

  return (
    <div className="p-2 space-y-6">
      {data.map((item, index) => (
        <div key={index}>
          <div className="flex items-start gap-3 mb-2">
            <p className="font-bold text-gray-800">Q{index + 1}:</p>
            <p className="font-semibold text-gray-800">{item?.question}</p>
          </div>
          <div className="flex items-start gap-3 pl-8">
            <p className="font-semibold text-gray-500">A:</p>
            <p className="text-gray-600">{item?.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Tab2;