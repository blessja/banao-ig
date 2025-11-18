import Button from "@/components/Button/Button";
import { CustomSpinner } from "@/svg";
import React, { useEffect, useState } from "react";
import CheatingAction from "./CheatingAction";

const data = [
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
    title: "Looking away detection",
    description:
      "Monitor when the candidate looks away from the screen or camera during the assessment.",
  },
  // {
  //   title: "Desktop environment",
  //   description:
  //     "Require candidates to use the desktop application for interviews and assessments instead of browser-based access.",
  // },
    {
    title: "KYC verification",
    description:
      "Require candidates to complete KYC (Know Your Customer) identity verification using Aadhaar or PAN before starting the interview.",
  },
    {
    title: "Lip sync detection",
    description:
      "Verify that candidate's lip movements are synchronized with their audio during video recording.",
  },
  // {
  //   title : "Sigle tab screen share detection",
  //   description : "Monitoring if the candidate tries to share their screen or open additional tabs while the test is in progress.",
  // },

]; 

interface PageInterface {
  settingDataFunction: (settingData: boolean[]) => void;
  value: boolean[];
  postFunction?: () => void;
}
const CheatingDetection: React.FC<PageInterface> = ({
  value,
  settingDataFunction,
  postFunction,
}) => {
  const [allChecked, setAllChecked] = useState([...value]);
  const [submitting, setSubmitting] = useState<boolean>(false); // submitting state
  const handleButtonClick = () => {
    setSubmitting(true);
    postFunction?.(); // Call the postFunction when button is clicked
  };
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

  /*const handleToggleChange = (isChecked: boolean, index: number) => {
  console.log("index",index)
    const arr = allChecked;
  console.log("arr",arr)
    arr[index] = isChecked;
  console.log("arr",arr)
    setAllChecked((prev)=>arr);
    settingDataFunction(allChecked);
  };*/

  const handleToggleChange = (isChecked: boolean, index: number) => {
    setAllChecked((prev) => {
      const newChecked = [...prev];
      newChecked[index] = isChecked; // Update the specific index
      settingDataFunction(newChecked); // Notify parent with the updated state
      return newChecked; // Return the new state
    });
  };

  return (
    <div className="flex justify-center w-full bg-gray-50">
      <div className="flex flex-col mt-8 bg-white shadow-sm border rounded-md p-4 md:p-6 mx-4 md:mx-0 w-full md:w-2/3">
        <div>
          <p className=" font-bold text-[20px] md:text-2xl">Cheating Detection</p>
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

        {
          postFunction && <div className="w-full relative inline-block group mt-6">
            <Button
              onClick={handleButtonClick}
              variant="cubic"
              className={` relative active:bg-[#5F6B7A] active:left-[0.10rem] z-10 active:top-[0.10rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-160 text-sm font-medium font-helvetica-neue leading-tight w-full ${submitting
                  ? "bg-gray-500"
                  : "bg-black text-white border border-slate-800"
                }`}
              disabled={submitting}
            >
              {submitting ? <CustomSpinner /> : "Create AI Interview"}
            </Button>
            <button
              className="absolute inset-0 h-9 pt-6 w-full bg-white border border-slate-800 z-5 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
              id="shadow-button"
            ></button>
          </div>
        }
      </div>
    </div>
  );
};

export default CheatingDetection;