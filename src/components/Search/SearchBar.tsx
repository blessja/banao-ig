"use client";
import React, { ChangeEvent, FC, useEffect, useRef, useState } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Input } from "../ui/input";
import { XIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBarProps{
  className?: string;
  disabled?: boolean;
  placeholder?: string;
  initialValue?: string;
  searchIconClass?: string;
  closeIconClass?: string;
  onSearchChange: (searchTerm: string) => void;
  error?: string;
}

const SearchBar: FC<SearchBarProps> = ({disabled=false,error="" ,className, placeholder, initialValue='', searchIconClass, closeIconClass,onSearchChange }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState<string>(initialValue);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setText(value);
    onSearchChange(value); 
  };

  useEffect(() => {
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
  }, []);

  return (
    <div className="relative">

      <div className="relative bg-neutral-100 hover:bg-neutral-200 rounded-lg transition-all duration-200">
        <MagnifyingGlassIcon className={cn("h-5 w-5 absolute top-2 left-3 text-gray-400",searchIconClass)} />
        <Input
          disabled={disabled}
          ref={inputRef}
          type="text"
          value={text}
          onChange={handleChange}
          className={cn("pr-3 pl-10 py-2 placeholder:text-gray-400 focus-visible:bg-neutral-50 focus-visible:placeholder-neutral-300 bg-transparent placeholder:text-sm font-normal font-inter w-full rounded-lg", className)}
          placeholder={placeholder??"Search for a skill"}
        />
        <XIcon
          className={cn(
            text.length > 0 ? "block" : "hidden",
            "bg-neutral-200 border-0 rounded-full p-1 outline-none text-gray-400 h-5 w-5 absolute top-2 right-3 cursor-pointer",
            closeIconClass
          )}
          onClick={() => {
            setText("");
            onSearchChange(""); 
          }}
        />
      </div>
      {error && <p className="text-red-500 text-[11px] -bottom-5 left-0 absolute">{error}</p>}
    </div>
  );
};

export default SearchBar;
