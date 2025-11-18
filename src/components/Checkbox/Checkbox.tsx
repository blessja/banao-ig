// Checkbox.tsx
import React from "react";

interface CheckboxProps {
  id?: string;
  label?: string;
  isChecked?: boolean;
  onCheckboxChange?: () => void;
}

const Checkbox: React.FC<CheckboxProps> = ({
  id,
  label,
  isChecked,
  onCheckboxChange,
}) => {
  return (
    <div
      className={`flex items-center space-x-2 border rounded-lg p-3 cursor-pointer ${
        isChecked ? "bg-blue-200" : ""
      }`}
      onClick={onCheckboxChange} // Toggle checkbox on click
    >
      <input
        type="checkbox"
        id={id}
        className="border border-gray-400"
        checked={isChecked}
        onChange={() => {}} // Empty handler to prevent default behavior
      />
      <label htmlFor={id} className="cursor-pointer" onClick={onCheckboxChange}>
        {label}
      </label>
    </div>
  );
};

export default Checkbox;
