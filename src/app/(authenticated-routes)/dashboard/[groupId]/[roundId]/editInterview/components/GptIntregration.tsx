import React from "react";

const data = [
  {
    title: "ChatGPT Integration",
    description:
      "Enable AI-powered conversation capabilities during the interview process.",
  }
]; 

interface GptIntegrationProps {
  gptIntegration: boolean;
  setGptIntegration: (value: boolean) => void;
}

const GptIntegration: React.FC<GptIntegrationProps> = ({
  gptIntegration,
  setGptIntegration
}) => {
  interface ToggleSwitchProps {
    value: boolean;
    onChange: (isChecked: boolean) => void;
  }
  
  const SwitchComponent: React.FC<ToggleSwitchProps> = ({
    value,
    onChange,
  }) => {
    const handleToggle = () => {
      onChange(!value);
    };

    return (
      <label className="inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          checked={value}
          className="sr-only peer"
          onChange={handleToggle}
        />
        <div
          className="relative w-14 h-7 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-black"
          onClick={handleToggle}
        ></div>
      </label>
    );
  };

  return (
    <div className="flex justify-center w-full bg-gray-50">
      <div className="flex flex-col mt-8 bg-white shadow-sm border rounded-md p-4 md:p-6 mx-4 md:mx-0 mb-8 w-full md:w-2/3">
        <div>
          <p className="font-bold text-2xl">AI Integration</p>
        </div>
        <div className="flex flex-col">
          {data.map((item, index) => (
            <div key={index}>
              <div className="py-4 flex justify-between items-center">
                <div>
                  <p>{item.title}</p>
                  <p className="text-xs text-gray-500">{item.description}</p>
                </div>
                <SwitchComponent
                  value={gptIntegration}
                  onChange={setGptIntegration}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GptIntegration;