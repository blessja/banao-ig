import React, { ChangeEvent, FC, useEffect, useRef, useState } from "react";
import {
  MagnifyingGlassIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { Input } from "../ui/input";
import { XIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  title?: string;
  className?: string;
  placeholder?: string;
  initialValue?: string;
  searchIconClass?: string;
  closeIconClass?: string;
  onSearchChange: (searchTerm: string) => void;
  suggestions?: { id: number; name: string }[];
  onSelectSuggestion?: (suggestion: { id: number; name: string }) => void;
}

const SectionSearch: FC<SearchBarProps> = ({
  className,
  placeholder,
  initialValue = "",
  searchIconClass,
  closeIconClass,
  onSearchChange,
  suggestions = [],
  onSelectSuggestion,
  title,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState<string>(initialValue);
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setText(value);
    onSearchChange(value);
    // setShowSuggestions(true); // NOW IT WILL NOT SHOW SUGGESTION IN UNTITLED
  };

  const handleSuggestionClick = (suggestion: { id: number; name: string }) => {
    setText(suggestion.name);
    setShowSuggestions(false);
    if (onSelectSuggestion) {
      onSelectSuggestion(suggestion);
    }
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
      <p className="pb-2">{title}</p>
      <div className="relative bg-white rounded-lg">
        <UserGroupIcon
          className={cn(
            "h-5 w-5 absolute top-2 left-3 text-gray-400",
            searchIconClass
          )}
        />
        <Input
          ref={inputRef}
          type="text"
          value={text}
          onChange={handleChange}
          className={cn(
            "pr-3 pl-10 py-2 placeholder:text-gray-400 bg-transparent placeholder:text-sm font-normal font-inter w-full rounded-lg",
            className
          )}
          placeholder={placeholder ?? "Untitled"}
          onFocus={() => {
            if (text) setShowSuggestions(true);
          }}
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
            setShowSuggestions(false);
          }}
        />
      </div>
    </div>
  );
};

// Utility function to highlight matched text
const highlightMatch = (text: string, query: string) => {
  const parts = text?.split(new RegExp(`(${query})`, "gi"));
  return parts?.map((part, index) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <span key={index} className="bg-yellow-200">
        {part}
      </span>
    ) : (
      <span key={index}>{part}</span>
    )
  );
};

export default SectionSearch;
