import React from "react";

interface LanguageOption {
  id: number;
  name: string;
}

interface LanguageSelectorProps {
  languages: LanguageOption[];
  selectedLanguageIndex: number;
  onLanguageChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  languages,
  selectedLanguageIndex,
  onLanguageChange
}) => {
  if (!languages || languages.length === 0) {
    return (
      <div className="nav bg-gray-300 w-full flex justify-between items-center px-2 py-1">
        <span className="text-sm text-gray-500">No languages available</span>
      </div>
    );
  }

  return (
    <div className="nav w-full flex justify-between items-center px-4 py-1" style={{ flex: "none" }}>
      <div className="flex items-center">
        {/* <span className="text-sm font-medium mr-2">Language:</span> */}
        <select 
          value={selectedLanguageIndex} 
          onChange={onLanguageChange} 
          className="bg-white w-41 h-10.5 rounded border border-gray-300 justify-between pt-2.5 pr-2 pb-2.5 pl-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {languages.map((language, index) => (
            <option key={language.id} value={index}>
              {language.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default LanguageSelector;