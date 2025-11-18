"use client";

import { FC, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { IconProps } from "@/svg";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

interface SecondaryDropdownProps {
  title: string;
  options: { value: string; label: string }[];
  selectedValues?: string[];
  Icon?: FC<IconProps>;
  handleSelection?: (value: string[]) => void;
}

const SecondaryDropdown: FC<SecondaryDropdownProps> = ({
  options,
  selectedValues = [],
  Icon,
  handleSelection,
  title,
}) => {
  const [show, setShow] = useState<boolean>(false);
  const toggleShow = () => setShow((prev) => !prev);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleChange = (str: string) => {
    const newSelectedValues = selectedValues.includes(str)
      ? selectedValues.filter((value) => value !== str)
      : [...selectedValues, str];
    handleSelection?.(newSelectedValues);
    setShow(false);
  };

  useEffect(() => {
    const outsideClickHandler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setShow(false);
      }
    };
    window.addEventListener("mousedown", outsideClickHandler);
    return () => {
      window.removeEventListener("mousedown", outsideClickHandler);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <p>{title}</p>
      <div
        onClick={toggleShow}
        className="w-full h-12 my-2 px-4 pl-11 py-3.5 bg-white rounded-lg shadow border border-zinc-200 justify-between items-center inline-flex relative cursor-pointer"
      >
        {Icon && (
          <Icon className="w-5 h-5 absolute top-1/2 -translate-y-1/2 left-4 text-gray-400" />
        )}
        <p className="text-gray-400 text-sm font-normal font-inter leading-tight">
          {/* {selectedValues.length > 0 ? selectedValues.join(", ") : "topic"} */}
          topics
        </p>
        {
          <ChevronDownIcon className="w-5 h-5 absolute top-1/2 -translate-y-1/2 right-4 text-gray-400" />
        }
        <div className="w-5 h-5 px-[3.75px] pt-[6.88px] pb-[6.87px] opacity-0 justify-center items-center flex" />
      </div>
      {show && (
        <div className="z-50 absolute flex flex-col left-0 right-0 w-full top-[calc(100%+0.5rem)] py-2 bg-white rounded-lg border border-gray-200">
          {options?.map((obj, i) => (
            <button
              onClick={() => handleChange(obj.value)}
              key={i}
              className={cn(
                "w-full h-12 px-4 py-3.5 hover:bg-indigo-50 cursor-pointer",
                selectedValues.includes(obj.value) && "bg-indigo-50"
              )}
            >
              <p className="text-slate-800 text-sm font-normal font-inter leading-tight text-left">
                {obj.label}
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SecondaryDropdown;
