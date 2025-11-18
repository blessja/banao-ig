"use client";

import React, { useEffect, useState } from "react";
import Button from "@/components/Button/Button";
import CheckboxComponent from "@/components/Checkbox/Checkbox";
import SearchBar from "@/components/Search/SearchBar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/components/ui/use-toast";
import { Topic } from "@/lib/interfaces";
import { CustomLoader } from "@/svg";

interface Tab1Props {
  role_id: number | undefined;
  topics: Topic[];
  onNext: () => void;
  skillLoader: boolean;
  selectedSkills: { [key: number]: boolean };
  setSelectedSkills: React.Dispatch<
    React.SetStateAction<{ [key: number]: boolean }>
  >;
}

const Tab1: React.FC<Tab1Props> = ({
  topics,
  skillLoader,
  onNext,
  selectedSkills,
  setSelectedSkills,
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  const { toast } = useToast();

  const handleSearchChange = (topic_name: string) => {
    setSearchTerm(topic_name);
  };

  const filteredItems = topics?.filter((item) =>
    item?.topic_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCheckboxChange = (id: number) => {
    setSelectedSkills((prevSelectedSkills) => ({
      ...prevSelectedSkills,
      [id]: !prevSelectedSkills[id],
    }));
  };

  const anySelected = Object.values(selectedSkills).some(
    (selected) => selected
  );

  const goNext = () => {
    if (anySelected) {
      onNext();
    } else {
      toast({
        description: "Please select a skill",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="w-full bg-white flex flex-col gap-4 rounded-lg shadow-lg border">
      <div className="p-4 flex flex-col gap-2">
        <p className="font-bold text-lg">Select skills</p>
        <SearchBar onSearchChange={handleSearchChange} />
      </div>
      <p className="font-bold text-sm px-6">
        All skills ({filteredItems?.length || 0})
      </p>
      <ScrollArea className="h-72">
        <div className="flex flex-col gap-2 px-4">
          {skillLoader ? (
            <div className="h-72 w-full flex justify-center items-center">
              <CustomLoader />
            </div>
          ) : (
            filteredItems?.map((item, index) => (
              <CheckboxComponent
                key={index}
                id={String(item?.id)}
                label={item?.topic_name}
                isChecked={selectedSkills[item?.id] || false}
                onCheckboxChange={() => handleCheckboxChange(item.id)}
              />
            ))
          )}
        </div>
      </ScrollArea>
      <hr />
      <div className="p-4 z-0">
        <div className="relative w-full inline-block group">
          <Button
            variant="cubic"
            className={`text-sm font-medium leading-tight m-auto ${
              anySelected
                ? " relative active:bg-[#5F6B7A] active:left-[0.18rem]  active:top-[0.18rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-10 before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-160 bg-black text-white border border-slate-800"
                : "active:bg-[#F8F8F8] peer active:left-[0.18rem]  active:top-[0.18rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-10 before:rotate-6 before:bg-gray-400 before:opacity-30 before:duration-500  hover:before:translate-x-160 overflow-hidden bg-white text-slate-800 border border-slate-800"
            }`}
            onClick={goNext}
          >
            <p>Add selected skills</p>
          </Button>
          <button
            className={`${
              anySelected
                ? "absolute inset-0 h-9 w-full bg-white border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                : "absolute inset-0 h-9 w-full peer-active:bg-white bg-black border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
            }`}
            id="shadow-button"
          ></button>
        </div>
      </div>
    </div>
  );
};

export default Tab1;
