import React, { useState, useEffect } from "react";
import {ChevronUpIcon} from "@heroicons/react/24/outline";

const options = [
  {value: "warning", name:"Give warning to candidate"},
  {value: "close", name:"Close the interview"}
];

interface CheatingActionProps {
  defaultSelected?: string; 
  onChange?: (selectedIndex: string) => void; 
  value?: string; 
  name?: string; 
}

const CheatingAction: React.FC<CheatingActionProps> = ({ defaultSelected = 'warning', onChange }) => {
 
  const [selected, setSelected] = useState<string>(defaultSelected);
  const [isOpen, setIsOpen] = useState<boolean>(true);

  useEffect(() => {
    setSelected(defaultSelected); // Sync internal state with defaultSelected prop
  }, [defaultSelected]);

  const handleSelectionChange = (option: typeof options[0]) => {
    setSelected(option.value); // Update the selected option
    if (onChange) {
      onChange(option.value); // Notify parent of the change
    }
  };

  const toggleVisibility = () => {
    setIsOpen((prev) => !prev); // Toggle the visibility state
  };

  return (
    <div className="w-full mx-auto mt-6 ">
      <div className="flex justify-between items-center">
        <h2 className="font-bold text-[20px] leading-[28px] tracking-[-0.02em]">
          What to do when cheating is detected during interview?
        </h2>
      </div>
      {isOpen && (
        <div className="flex flex-col gap-2 mt-4">
          {options.map((option, idx) => (
            <label
              key={idx}
              className="flex items-center justify-between cursor-pointer text-base font-normal hover:bg-gray-100 py-4 px-1 rounded-lg transition duration-200 ease-in-out"
            >
              {option.name}
              <input
                type="radio"
                name="cheating-action"
                checked={selected === option.value}
                onChange={() => handleSelectionChange(option)}
                className="form-radio h-6 w-6 text-blue-600 transition duration-150 ease-in-out"
              />
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

export default CheatingAction;