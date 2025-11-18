"use client";

import { FC, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { IconProps } from "@/svg";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useToast } from "../ui/use-toast";

interface SecondaryDropdownProps {
  title: string;
  options: { value: string; label: string }[];
  selectedValue?: string;
  Icon?: FC<IconProps>;
  handleSelection?: (value: string) => void;
  hinderOverflow?: boolean;
  error?: string;
}

const NoOfQueDropdown: FC<SecondaryDropdownProps> = ({
  options,
  selectedValue,
  Icon,
  handleSelection,
  title,
  error = "",
}) => {
  const { toast } = useToast();
  const [show, setShow] = useState<boolean>(false);
  const toggleShow = () => {
    if (options.length === 0) {
      toast({
        variant: "destructive",
        description: "No Questions to select",
      });
      return;
    }
    setShow((prev) => !prev);
  };
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleChange = (str: string) => {
    setShow(false);
    handleSelection?.(str);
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
        className={cn(
          "w-full h-12 my-2 px-4 py-3.5 bg-white rounded-lg shadow border justify-between items-center inline-flex relative cursor-pointer",
          show ? "border-[#1B69F8]" : "border-zinc-200",
          Icon === undefined ? "pl-3.5" : " pl-11"
        )}
      >
        {Icon && (
          <Icon className="w-5 h-5 absolute top-1/2 -translate-y-1/2 left-4 text-gray-400" />
        )}
        <p
          className={cn(
            selectedValue === "-" ? "text-gray-400" : "text-gray-700",
            "text-sm font-normal font-inter leading-tight"
          )}
        >
          {selectedValue ?? "-"}
        </p>
        {/* { show
          ?<ChevronUpIcon className="w-5 h-5 absolute top-1/2 -translate-y-1/2 right-4 text-gray-400" />
          :<ChevronDownIcon className="w-5 h-5 absolute top-1/2 -translate-y-1/2 right-4 text-gray-400" />
        } */}
        <ChevronDownIcon
          className={cn(
            "w-5 h-5 absolute top-1/2 -translate-y-1/2 right-4 text-gray-400 transition-all duration-200",
            show && "rotate-180"
          )}
        />

        {error && (
          <p className="absolute text-red-500 -bottom-5 text-[11px] left-0">
            {error}
          </p>
        )}
      </div>

      <div
        className={cn(
          "transition-all duration-200 ease-in-out overflow-hidden absolute left-0 right-0 z-50 bg-white rounded-lg shadow border border-zinc-200",
          show ? "max-h-[224px] py-2 opacity-100" : "max-h-0 opacity-0 py-0"
        )}
        style={{
          top: "calc(100% + 0.5rem)", // Keeps the dropdown below the button
        }}
      >
        <div className="max-h-56 overflow-y-scroll custom-scroll">
          {options.map((obj, i) => (
            <button
              onClick={() => {
                handleChange(obj.value);
              }}
              key={i}
              className={cn(
                "w-full h-12 px-4 py-3.5 hover:bg-indigo-50 cursor-pointer",
                selectedValue === obj.value && "bg-indigo-50"
              )}
            >
              <p className="text-slate-800 text-sm font-normal font-inter leading-tight text-left">
                {obj.label}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NoOfQueDropdown;
