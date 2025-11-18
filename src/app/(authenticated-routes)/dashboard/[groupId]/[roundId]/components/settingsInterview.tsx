import Button from "@/components/Button/Button";
import { CustomSpinner } from "@/svg";
import React, { useEffect, useState } from "react";

const data = [
  {
    title: "Tab proctoring",
    description:
      "Tracking of whether the candidate moved out of the tab during the test.",
  },
  {
    title: "Multiple people detection",
    description:
      "Tracking of whether the candidate moved out of the tab during the test.",
  },
  {
    title: "Face not detected",
    description:
      "Detects if the candidate's face is not visible during the test.",
  },
  {
    title: "Multiple monitors detection",
    description:
      "Identifying if any external monitors that are connected for assessments that happen on browser.",
  },
  {
    title: "Al plagiarism detection",
    description:
      "This will detect whether a candidate has received help from an outside source. This feature uses artificial intelligence.",
  },
  {
    title: "Copy / Paste tracking",
    description:
      "Tracking of whether the candidate has pasted something in the test.",
  },
];

interface PageInterface {
  settingDataFunction: (settingData: boolean[]) => void;
  value: boolean[];
  postFunction?: () => void;
}
const SettingsInterview: React.FC<PageInterface> = ({
  value,
  settingDataFunction,
}) => {
  const [allChecked, setAllChecked] = useState([...value]);

  useEffect(() => {
    setAllChecked([...value]);
  }, [value]);

  interface ToggleSwitchProps {
    value: boolean;
    onChange: (isChecked: boolean, index: number) => void;
    index: number;
  }
  const SwitchComponent: React.FC<ToggleSwitchProps> = ({
    value,
    onChange,
    index,
  }) => {
    const [isChecked, setIsChecked] = useState(value);

    const handleToggle = () => {
      const newChecked = !isChecked;
      setIsChecked(newChecked);
      onChange(newChecked, index);
    };
    useEffect(() => {
      setIsChecked(value); // Sync internal state with external value
    }, [value]);

    return (
      <label className="inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          value=""
          defaultChecked={isChecked}
          className="sr-only peer"
        />
        <div
          className="relative w-14 h-7 bg-gray-200     rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all dark:border-gray-600 peer-checked:bg-black"
          onClick={handleToggle}
        ></div>
      </label>
    );
  };

  const handleToggleChange = (isChecked: boolean, index: number) => {
    setAllChecked((prev) => {
      const newChecked = [...prev];
      newChecked[index] = isChecked; // Update the specific index
      settingDataFunction(newChecked); // Notify parent with the updated state
      return newChecked; // Return the new state
    });
  };

  return (
    <div className="flex justify-center w-full">
      <div className="flex flex-col mt-8  bg-white shadow-sm border rounded-md p-6 w-1/2">
        <div>
          <p className=" font-bold text-2xl">Settings</p>
        </div>
        <div className=" flex flex-col ">
          {data.map((item, index) => (
            ///<SwitchOption key={index} data={item} />

            <div key={index}>
              <div className="py-4 flex justify-between items-center">
                <div>
                  <p>{item.title}</p>
                  <p className="text-xs text-gray-500">{item.description}</p>
                </div>
                <div>{/* <Switch  /> */}</div>

                {/* <Separator /> */}
                <SwitchComponent
                  value={allChecked[index]}
                  onChange={handleToggleChange}
                  index={index}
                />
              </div>{" "}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SettingsInterview;
