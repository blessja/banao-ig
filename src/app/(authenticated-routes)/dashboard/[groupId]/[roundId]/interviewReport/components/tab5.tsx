import React, { useState } from "react";

interface SupportingFactors {
  advantages: string[];
  disadvantages: string[];
}

interface TableRow {
  id: number;
  skill: string;
  percentage: number;
  level: string;
  short_summary: string;
  skill_name: string;
  summary: string;
  supporting_factors: SupportingFactors;
}

interface TableDataProps {
  data: TableRow[] | null;
  shortSummary?: string;
  finalSummary?: string;
}

const Tab5: React.FC<TableDataProps> = ({
  data,
  shortSummary,
  finalSummary,
}) => {
  const [showLongSummary, setShowLongSummary] = useState(false); // State to toggle visibility
  const tableData = Array.isArray(data) ? data : [];

return (
    shortSummary && shortSummary?.length > 1 ?
      <div className="">
        {/* Render the Short Summary only if long summary is not shown */}
        {!showLongSummary && shortSummary && (
          <div className="mb-4">
            {shortSummary.split("\n").map((paragraph, index) => (
              <p key={index} className="text-gray-500 text-sm">
                {paragraph}
              </p>
            ))}
            <button
              className="text-blue-500 text-sm underline mt-3"
              onClick={() => setShowLongSummary(true)}
            >
              View Long Summary
            </button>
          </div>
        )}

        {/* Render the Long Summary and the rest of the data when showLongSummary is true */}
        {showLongSummary && (
          <>
            {finalSummary && (
              <div className="mb-4">
                {finalSummary.split("\n").map((paragraph, index) => (
                  <p key={index} className="text-gray-500 text-[0.82rem] mb-2">
                    {paragraph}
                  </p>
                ))}
              </div>
            )}

            <ul>
              {tableData.length > 0 ? (
                tableData.map((row, index) => {
                  const { advantages = [], disadvantages = [] } =
                    row.supporting_factors || {};

                  return (
                    <li key={index} className="py-1">
                      <div>
                        <h1 className="text-xl text-[#152137] font-medium mb-3">
                          {row.skill_name}
                        </h1>
                        <div className="text-[0.82rem] text-gray-500 mb-[1.5rem] break-words">
                          {row.summary}
                        </div>
                      </div>
                    </li>
                  );
                })
              ) : (
                <p className="text-gray-500">No data available</p>
              )}
            </ul>
          </>
        )}
      </div>
      : <div className="ml-4">summary not available</div>
  );
};

export default Tab5;
