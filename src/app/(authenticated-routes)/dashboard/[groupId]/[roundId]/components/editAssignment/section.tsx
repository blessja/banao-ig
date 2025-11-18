"use client";
import React, { useEffect, useState, useRef } from "react";
import {
  ChartBarIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import TrashIcon from "@/svg/custom/trash-icon";
import { EllipsisVertical } from "lucide-react";
import SliderComponent from "@/components/Slider/SliderComponent";
import NoOfQueDropdown from "@/components/Dropdown/NoOfQueDropdown";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
// Make sure this import path is correct for your project structure
import { getSampleQuestionAssessment } from "@/services/assessment";
import { useParams } from "next/navigation";
import { toast } from "@/components/ui/use-toast";

interface Topic {
  id: number;
  name: string;
  difficulty_level: number;
  question_count: number;
  total_no_of_questions?: number;
  custom_name?: string;
  sectionKey?: number;
}

interface SectionProps {
  difficulty: number;
  topic: Topic;
  sectionKey: number | string;
  token: string;
  codingDetails: any;
  allSkills: Topic[];
  isOpen?: boolean;
  addedData?: any;
  setData: (data: any) => void;
  onAssessmentDetailChange: (id: number, field: string, value: number, text?: string) => void;
  onSave: (id: number, updatedTopic: Partial<Topic>) => void;
  setThisTopicId: (newId: number) => void;
}


const Section: React.FC<SectionProps> = ({
  difficulty,
  allSkills,
  topic,
  isOpen = false,
  addedData,
  onAssessmentDetailChange,
  onSave,
  setData,
}) => {
  const [toggle, setToggle] = useState<boolean>(isOpen);
  const params = useParams();
  const groupId = params?.groupId as string | undefined;
  const [hoveringOnThisSection, setHoveringOnThisSection] = useState<boolean>(false);
  const [selectedNoOfQuestions, setSelectedNoOfQuestions] = useState<string>(
    String(topic.question_count || 3)
  );


  const [showSampleQuestions, setShowSampleQuestions] = useState<boolean>(false);
  const [sampleQuestionsLoading, setSampleQuestionsLoading] = useState<boolean>(false);
  const [sampleQuestions, setSampleQuestions] = useState<string[]>([]);

  // AbortController ref for cancelling pending requests
  const abortControllerRef = useRef<AbortController | null>(null);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: String(topic.sectionKey || topic.id),
    disabled: toggle,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  useEffect(() => {
    const temp: any = topic;
    setSelectedNoOfQuestions(String(temp.question_count || 3));
  }, [topic]);
  
  const fetchSampleQuestions = async (difficultyLevel: number) => {
    if (!topic.name) return; // Don't fetch if there's no topic name
    
    // Cancel any pending request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Create new AbortController for this request
    abortControllerRef.current = new AbortController();
    const signal = abortControllerRef.current.signal;

    setSampleQuestionsLoading(true);
    try {
      // The API call is here. You can uncomment it when ready.
      const response = await getSampleQuestionAssessment({
        topic: {
          name: topic.name,
          difficulty_level: difficultyLevel,
          question_count: 5
        },
        group_id: Number(groupId)
      }, signal);

      // Check if the request was aborted
      if (signal.aborted) {
        return;
      }

      if (response && response.questions) {
        setSampleQuestions(response.questions);
      } else {
        setSampleQuestions([]);
      }
    } catch (error: any) {
      // Don't show error if request was aborted
      if (error.name === 'AbortError') {
        console.log('Request was aborted');
        return;
      }
      console.error("Error fetching sample questions:", error);
      setSampleQuestions([]);
    } finally {
      // Only update loading state if request wasn't aborted
      if (!signal.aborted) {
        setSampleQuestionsLoading(false);
      }
    }
  };

    // Auto-save function
  const autoSave = () => {
    if (!topic.name?.trim()) {
      return;
    }

    // Use sectionKey or id for identification
    const sectionId = topic.sectionKey || topic.id;

    // Prepare the updated topic data
    const updatedTopic: Partial<Topic> = {
      name: topic.name,
      custom_name: topic.custom_name || topic.name,
      question_count: topic.question_count,
      difficulty_level: topic.difficulty_level
    };

    onSave(sectionId, updatedTopic);
  };

  // Auto-save when relevant data changes
  useEffect(() => {
    if (topic.name || topic.custom_name) {
      const timeoutId = setTimeout(() => {
        autoSave();
      }, 500); // Debounce auto-save by 500ms

      return () => clearTimeout(timeoutId);
    }
  }, [topic.name, topic.custom_name, topic.question_count, topic.difficulty_level]);

  const handleToggle = () => {
    const newToggleState = !toggle;
    setToggle(newToggleState);

    // When opening the section, fetch sample questions
    if (newToggleState) {
      setShowSampleQuestions(true);
      fetchSampleQuestions(topic.difficulty_level || 1);
    } else {
      setShowSampleQuestions(false);
      setSampleQuestionsLoading(false);
    }
  };
  
  useEffect(() => {
    if (isOpen == true) {
      setToggle(isOpen);
      // Fetch sample questions when opened programmatically
      setShowSampleQuestions(true);
      fetchSampleQuestions(topic.difficulty_level || 1);
    }
  }, [isOpen]);

  // Cleanup effect to cancel pending requests on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);
  
  
  const generateQuestionOptions = () => {
    const totalQuestions = topic.total_no_of_questions || 10;
    return Array.from({ length: totalQuestions }, (_, i) => ({
      value: String(i + 1),
      label: i === 0 ? "1 Question" : `${i + 1} Questions`,
    }));
  };

  const handleDifficultyChange = (value: number) => {
    onAssessmentDetailChange(topic.sectionKey || topic.id, "difficulty_level", value);

    if(!(topic.name || topic.custom_name)) {
      toast({
        description: "Enter a skill to fetch sample questions.",
        variant: "destructive",
      });
      return;
    }

    if (toggle && showSampleQuestions && (topic.custom_name || topic.name)) {
        fetchSampleQuestions(value);
    }
  };

  const getSectionTitle = (topic: Topic): string => {
    const name = topic.custom_name || topic.name;
    if (!name) return 'Untitled';
    const level = topic.difficulty_level;
    if (level >= 1 && level <= 3) return `${name} (Basic)`;
    if (level >= 4 && level <= 6) return `${name} (Intermediate)`;
    if (level >= 7 && level <= 10) return `${name} (Advanced)`;
    return name;
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onMouseLeave={() => setHoveringOnThisSection(false)}
      onMouseOver={() => setHoveringOnThisSection(true)}
      className={`p-1 py-2 md:p-4 rounded-lg ${hoveringOnThisSection && !toggle ? "bg-gray-50" : ""} ${toggle ? "border bg-gray-50 rounded-md" : ""} ${isDragging ? "z-50" : ""}`}
    >
      <header className="grid grid-cols-12 cursor-pointer" onClick={handleToggle}>
        <div className="col-span-9 md:col-span-6 flex items-center gap-1 md:gap-4">
            <div className={`flex items-center select-none ${toggle ? "cursor-not-allowed opacity-50" : "cursor-grab active:cursor-grabbing"}`} {...(!toggle ? attributes : {})} {...(!toggle ? listeners : {})} style={{ touchAction: 'none' }} onClick={(e) => e.stopPropagation()}>
                <EllipsisVertical className={`size-4 ${toggle ? "text-gray-300" : "text-gray-500 hover:text-gray-700"}`} />
                <EllipsisVertical className={`size-4 -ml-2 ${toggle ? "text-gray-300" : "text-gray-500 hover:text-gray-700"}`} />
            </div>
            <div>
                {toggle ? <ChevronDownIcon className="cursor-pointer size-5" /> : <ChevronRightIcon className="cursor-pointer size-5" />}
            </div>
            <div className="overflow-hidden">
                <p className="truncate text-sm md:text-base">{getSectionTitle(topic)}</p>
                {(topic.question_count || 0) > 0 ? <p className="text-xs truncate">{topic.question_count} questions</p> : <p className="text-xs text-red-500 truncate">No Questions yet</p>}
            </div>
        </div>
        <div className="col-span-2 md:col-span-2 flex gap-1 md:gap-4 items-center">
            <ClockIcon className="size-4 md:size-5 text-gray-400 flex-shrink-0" />
            <p className="text-gray-400 text-xs md:text-sm truncate">{topic.question_count ? `${topic.question_count * 2} mins` : "0 mins"}</p>
        </div>
        <div className="col-span-1 md:col-span-4 relative" onClick={(e) => e.stopPropagation()}>
            <TrashIcon className={`size-5 absolute top-2 right-0 text-gray-400 hover:text-red-400 cursor-pointer block ${(hoveringOnThisSection || toggle) ? '' : 'md:hidden'}`} onClick={() => { const updatedData = addedData.filter((item: any) => item.sectionKey ? item.sectionKey !== topic.sectionKey : item.id !== topic.id); setData(updatedData); }} />
        </div>
      </header>
      {toggle && (
        <div className="mt-4 px-2 pl-6 md:pl-20 md:px-20">
            <div className="flex flex-col gap-4">
                <div className="flex flex-col">
                    <span>Which skills do you ask questions on?</span>
                    <input type="text" value={topic.name || ""} onChange={(e) => onAssessmentDetailChange(topic.sectionKey || topic.id, "name", 0, e.target.value)} className="w-full h-12 my-2 px-4 pl-2 py-3.5 border-zinc-200 rounded-lg shadow border" placeholder="Enter skill name"/>
                </div>
                <NoOfQueDropdown title={"Number of questions?"} options={generateQuestionOptions()} selectedValue={selectedNoOfQuestions} Icon={ChartBarIcon} handleSelection={(value) => { setSelectedNoOfQuestions(value); onAssessmentDetailChange(topic.sectionKey || topic.id, "question_count", parseInt(value)); }} />
            </div>
            <div className="flex flex-col gap-8 mt-4">
                <SliderComponent max={10} value={difficulty} min={1} step={1} title={"Difficulty level"} onChange={handleDifficultyChange} />
                {showSampleQuestions && (
                    <div className="mb-4">
                        <h3 className="text-lg font-medium mb-4">Sample Questions</h3>
                        {sampleQuestionsLoading ? (
                            <div className="flex flex-col items-center justify-center py-8 px-4 bg-white rounded-lg border border-gray-200">
                                <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
                                <p className="text-gray-600 text-center">Loading Sample Questions</p>
                            </div>
                        ) : (
                            <div className="bg-white rounded-lg border border-gray-200 p-4">
                                {sampleQuestions.length > 0 ? (
                                    <div className="space-y-3">
                                        {sampleQuestions.map((question, index) => (
                                            <div key={index} className="p-3 bg-gray-50 rounded-md text-sm text-gray-700">{question}</div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-gray-500 text-center py-4">No sample questions available</p>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
      )}
    </div>
  );
};

export default Section;