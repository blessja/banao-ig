import React from "react";

const Tabel = ({ data, headings }: { data: any[]; headings: string[] }) => {
  const safeData = Array.isArray(data) ? data : [];
  
  // Filter out skills with name "behavioural and general"
  const filteredData = safeData.filter(skill => {
    const skillName = skill?.skill_name?.toLowerCase();
    return skillName !== 'behavioural and general';
  });

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-gray-300">
        <thead className="text-left w-full text-[14px] font-semibold text-[#737780]">
          <tr>
            {headings.map((heading, idx) => (
              <th
                key={idx}
                className={`px-4 py-2 ${idx == 0 ? "w-2/12" : "w-5/12"}`}
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredData.map((skill, idx) => (
            <tr key={idx + 1} className="">
              <td className="px-4 py-2">{idx + 1}</td>
              <td className="px-4 py-2">
                <span className="flex flex-col">
                    {skill?.skill_name || 'N/A'}
                    <span className="text-[10px] text-gray-400 capitalize">
                      {(() => {
                        const diff = typeof skill?.difficulty_level === 'number' ? skill.difficulty_level : null;
                        if (diff === null) return skill?.level || 'beginner';
                        if (diff >= 0 && diff <= 3) return 'Beginner';
                        if (diff >= 4 && diff <= 6) return 'Intermediate';
                        if (diff >= 7 && diff <= 10) return 'Advanced';
                        return skill?.level || 'beginner';
                      })()}
                    </span>
                </span>
              </td>
              <td className="px-4 py-2 flex gap-2 items-center">
                <div className="w-full rounded-full h-2 bg-gray-200">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${skill?.score || 0}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600">
                  {skill?.score || 0}%
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {/* Show "No Data" message when filtered array is empty */}
      {filteredData.length === 0 && (
        <div className="text-center my-10">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-500">
            🚫 No Data Available
          </h2>
        </div>
      )}
    </div>
  );
};

export default Tabel;