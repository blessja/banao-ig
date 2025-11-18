"use client"; // Ensures the component can handle client-side interactions

import { FC, useState } from "react";
import {
  ChartBarIcon,
  AcademicCapIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

interface DropdownProps {
  question: {
    title: string;
    icon: string;
    placeholder: string;
    options: {
      id: number;
      value: string;
    }[];
  };
  selectedValue: number;
  onChange: (value: number) => void;
}

const iconMap: Record<string, JSX.Element> = {
  chart: <ChartBarIcon className="h-5 w-5 text-gray-500" />,
  cap: <AcademicCapIcon className="h-5 w-5 text-gray-500" />,
  users: <UserGroupIcon className="h-5 w-5 text-gray-500" />,
};

const Dropdown: FC<DropdownProps> = ({ question, selectedValue, onChange }) => {
  return (
    <div className="mb-4">
      <p className="text-sm py-2">{question.title}</p>
      <div className="flex items-center space-x-2 border rounded-lg w-full">
        {iconMap[question.icon] || (
          <ChartBarIcon className="h-5 w-5 text-gray-500" />
        )}
        <Select value={String(selectedValue)} onValueChange={(value) => onChange(Number(value))}>
          <SelectTrigger>
            <SelectValue
              className="text-gray-700"
              placeholder={question.placeholder}
              
            /> 
            

          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {question.options?.map((option) => (
                <SelectItem key={option.id} value={String(option.id)}>
                  {option.value}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default Dropdown;
