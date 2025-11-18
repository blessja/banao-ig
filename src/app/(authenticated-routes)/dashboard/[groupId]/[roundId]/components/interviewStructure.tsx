import React, { useEffect, useMemo, useState } from "react";
import {
  AcademicCapIcon,
  ChartBarIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import TrashIcon from "@/svg/custom/trash-icon";
import SecondaryDropdown3 from "@/components/Dropdown/SecondaryDropdown3";
import NoOfQueDropdown from "@/components/Dropdown/NoOfQueDropdown";
import SliderComponent from "@/components/Slider/SliderComponent";
import Button from "@/components/Button/Button";
import { CustomSpinner } from "@/svg";
import { EllipsisVertical } from "lucide-react";
import { Inter } from "next/font/google";
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface SectionProps {
  sectionKey: number;
  topic_name?: string;
  number_of_questions?: number;
  difficulty_level?: number;
  total_no_of_questions?: number;
  allTopics?: any;
  isOpen?: boolean;
  onDelete: (sectionKey: number) => void;
  onSave: (sectionKey: number, updatedData: any) => void;
}

const InterviewStructure: React.FC<SectionProps> = ({
  sectionKey,
  topic_name,
  difficulty_level,
  number_of_questions,
  allTopics,
  isOpen = false,
  onDelete,
  onSave,
}) => {
  const [toggle, setToggle] = useState<boolean>(isOpen);
  const [hoveringOnThisSection, setHoveringOnThisSection] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [topic, setTopic] = useState({
    topic_name: topic_name || "",
    difficulty_level: difficulty_level || 1,
    number_of_questions: number_of_questions || 0,
  });

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: sectionKey });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const topicOptions = useMemo(() => (
    allTopics?.filter((t: any) => t.topic_name && t.topic_name.trim() !== "")
      .map((t: any) => ({
        label: t.topic_name,
        value: t.sectionKey,
      })) || []
  ), [allTopics]);

  const handleToggle = () => {
    setToggle(!toggle);
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      onSave(sectionKey, topic);
    } catch (error) {
      console.error("Error saving section:", error);
    } finally {
      setLoading(false);
      setToggle(false);
    }
  };

  const handleDelete = () => {
    onDelete(sectionKey);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTopic((prev) => ({
      ...prev,
      topic_name: e.target.value,
    }));
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onMouseLeave={() => setHoveringOnThisSection(false)}
      onMouseOver={() => setHoveringOnThisSection(true)}
      className={`p-4 rounded-lg ${hoveringOnThisSection && !toggle && "bg-gray-50"} ${toggle ? "border bg-gray-50 rounded-md" : ""}`}
    >
      <header className="grid grid-cols-12">
        <div className="col-span-6 flex items-center gap-4">
          <div
            className="flex items-center cursor-grab active:cursor-grabbing"
            {...attributes}
            {...listeners}
          >
            <EllipsisVertical className="text-gray-500 size-4" />
            <EllipsisVertical className="text-gray-500 size-4 -ml-2" />
          </div>
          <div>
            {toggle ? (
              <ChevronDownIcon
                className="cursor-pointer size-5"
                onClick={handleToggle}
              />
            ) : (
              <ChevronRightIcon
                className="cursor-pointer size-5"
                onClick={handleToggle}
              />
            )}
          </div>
          <div>
            <p>
              {topic.topic_name && topic.topic_name.length > 0
                ? `${topic.topic_name} ${topic.difficulty_level === 1 ? "(Basic)" : topic.difficulty_level === 2 ? "(Intermediate)" : topic.difficulty_level === 3 ? "(Advanced)" : ""}`
                : "Untitled"}
            </p>

            {(topic.number_of_questions || 0) > 0 ? (
              <p className="text-xs">
                {topic.number_of_questions || 10} questions
              </p>
            ) : (
              <p className="text-xs text-red-500">No Questions yet</p>
            )}
          </div>
        </div>
        <div className="col-span-2 flex gap-4">
          <ClockIcon className="size-5 text-gray-400" />
          <p className="text-gray-400 text-sm">
            {topic.number_of_questions === 0
              ? "0 mins"
              : `${topic.number_of_questions * 2 - 1} - ${topic.number_of_questions * 2 + 1} mins`}
          </p>
        </div>
        <div className="col-span-4 relative">
          {(hoveringOnThisSection || toggle) && (
            <TrashIcon
              className="size-5 absolute top-2 right-0 text-gray-400 hover:text-red-400 cursor-pointer"
              onClick={handleDelete}
            />
          )}
        </div>
      </header>
      {toggle && (
        <div className="mt-4 px-20">
          <div className="flex flex-col gap-4">
            <div>
              <p>Which topic do you want to cover in this section?</p>
              <input
                value={topic.topic_name}
                onChange={handleInputChange}
                className="w-full h-12 my-2 px-4 pl-2 py-3.5 border-zinc-200 rounded-lg shadow bord"
              />
            </div>
            <NoOfQueDropdown
              title={"Estimated no of questions?"}
              options={Array(10)
                .fill("")
                .map((_, i) => ({
                  value: `${i + 1}`,
                  label: `${i + 1} Question${i > 0 ? "s" : ""}`,
                }))}
              selectedValue={topic.number_of_questions.toString()}
              Icon={ChartBarIcon}
              handleSelection={(value) => {
                setTopic((prev) => ({
                  ...prev,
                  number_of_questions: parseInt(value, 10),
                }));
              }}
            />
          </div>
          <div className="flex flex-col gap-8">
            <SliderComponent
              max={3}
              min={1}
              step={1}
              value={topic.difficulty_level}
              title={"Difficulty level"}
              onChange={(value) => {
                let diff = value;
                if (value === 0) diff = 1;
                if (value === 50) diff = 2;
                if (value === 100) diff = 3;
                setTopic((prev) => ({
                  ...prev,
                  difficulty_level: diff,
                }));
              }}
            />

            <div className="relative inline-block group">
              <Button
                disabled={loading}
                variant="cubic"
                className={`relative h-9 peer z-10 active:bg-[#F8F8F8] active:left-[0.18rem] active:top-[0.18rem] overflow-visible border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white border text-slate-800`}
                onClick={handleSave}
              >
                <span className="absolute inset-0 overflow-hidden">
                  <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-160"></span>
                </span>
                {loading ? (
                  <div className="h-[17.5px] w-[46.16px] flex justify-center items-center">
                    <CustomSpinner />
                  </div>
                ) : (
                  <p>Save</p>
                )}
              </Button>
              <button
                className="absolute peer-active:bg-white inset-0 h-9 w-full bg-black border border-slate-800 z-5 rounded-lg shadow-lg top-[0.25rem] left-[0.25rem] group-hover:top-[0.313rem] group-hover:left-[0.313rem]"
                id="shadow-button"
              ></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InterviewStructure;