"use client";
import {
  ChangeEvent,
  FC,
  MouseEventHandler,
  useEffect,
  useRef,
  useState,
} from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

interface HRSearchBarProps {}

const HRSearchBar: FC<HRSearchBarProps> = ({}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState<string>("");
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  useEffect(() => {
    if (window) {
      const focusOnInput = (e: KeyboardEvent) => {
        if (e.altKey && e.key === "f") {
          e.stopPropagation();
          e.preventDefault();
          inputRef.current?.focus();
        }
      };
      window.addEventListener("keydown", focusOnInput);
      return () => {
        window.removeEventListener("keydown", focusOnInput);
      };
    }
  }, []);

  return (
    <div className="bg-neutral-100 rounded-lg relative">
      <MagnifyingGlassIcon className="size-5 absolute top-2 left-3 text-gray-400" />
      <input
        ref={inputRef}
        type="text"
        value={text}
        onChange={handleChange}
        className="h-9 pr-3 pl-10 py-2 placeholder:text-gray-400 bg-transparent placeholder:text-sm font-normal font-inter leading-tight w-[19.5rem] focus:outline-1 focus:outline-gray-200 rounded-lg"
        placeholder="Search Candidate"
      />
      <button
        onClick={()=>inputRef.current?.focus()}
        className="w-fit cursor-pointer hover:bg-gray-50 transition-all duration-300 absolute right-1 top-1 h-7 px-2 py-1 bg-white rounded-[0.3125rem] justify-center items-center gap-2 inline-flex"
      >
        <p className="text-gray-500 text-sm font-bold font-inter leading-tight">
          ⌥ F
        </p>
      </button>
    </div>
  );
};

export default HRSearchBar;
