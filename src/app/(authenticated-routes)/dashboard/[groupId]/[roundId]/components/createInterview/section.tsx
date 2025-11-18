// create interview
"use client";
import React, { use, useEffect, useState, useRef } from "react";
import {
  AcademicCapIcon,
  ChartBarIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import TrashIcon from "@/svg/custom/trash-icon";
import { EllipsisVertical } from "lucide-react";
import SliderComponent from "@/components/Slider/SliderComponent";
import Button from "@/components/Button/Button";
import { CustomSpinner } from "@/svg";
import NoOfQueDropdown from "@/components/Dropdown/NoOfQueDropdown";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useToast } from "@/components/ui/use-toast";
import {getSampleQuestionInterview} from "@/services/interview";
import { useParams } from "next/navigation";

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
  codingDetails: any;
  allSkills: Topic[];
  sectionKey: any;
  topic: any;
  token: string;
  isOpen?: boolean;
  addedData?: any;
  setThisTopicId: (id: number) => void;
  onAssessmentDetailChange: (id: number, field: string, value: number, text?: string) => void;
  onSave: (id: number, updatedTopic: Partial<Topic>) => void;
  setData: any;
}

const Section: React.FC<SectionProps> = ({
  setThisTopicId,
  codingDetails,
  difficulty,
  allSkills,
  topic,
  sectionKey,
  isOpen = false,
  addedData,
  onAssessmentDetailChange,
  onSave,
  setData,
}) => {
  const [toggle, setToggle] = useState<boolean>(isOpen);
  const params = useParams();
  const groupId = params?.groupId as string | undefined;
  const [hoveringOnThisSection, setHoveringOnThisSection] =
    useState<boolean>(false);
  const [allTopics, setAllTopics] = useState(allSkills);
  const [text, setText] = useState("");
  const [selectedNoOfQuestions, setSelectedNoOfQuestions] = useState<string>(
    String(topic.question_count || 3)
  );

  const [valueLabelArray, setValueLabelArray] = useState<
    { value: string; label: string; total_no_of_questions: number }[]
  >([]);

  const [loading, setLoading] = useState<boolean>(false);
  const [showSampleQuestions, setShowSampleQuestions] = useState<boolean>(false);
  const [sampleQuestionsLoading, setSampleQuestionsLoading] = useState<boolean>(false);
  const [sampleQuestions, setSampleQuestions] = useState<string[]>([]);
  
  // Add ref to track current AbortController
  const abortControllerRef = useRef<AbortController | null>(null);

  // Drag and drop setup
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: String(topic.sectionKey || topic.id),
    disabled: toggle, // Disable dragging when section is expanded
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const { toast } = useToast();

  const handleSearchChange = (searchText: string) => {
    setText(searchText);
  };

  const [name, setName] = useState<string>("");

  useEffect(() => {
    const t: any = topic;
    setName(t.custom_name ? t.custom_name : t.name || "");
    setText(t.custom_name || t.name || ""); // Initialize text with custom_name
  }, [topic]);

  useEffect(() => {
    const temp: any = topic;
    setSelectedNoOfQuestions(String(temp.question_count || 3));
  }, [topic]);

  // Function to fetch sample questions
  const fetchSampleQuestions = async (difficultyLevel: number) => {
    // Cancel any pending request
    if (abortControllerRef.current) {
      console.log("Cancelling previous sample questions request");
      abortControllerRef.current.abort();
    }

    // Create new AbortController for this request
    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    setSampleQuestionsLoading(true);
    try {
      const response = await getSampleQuestionInterview(
        {
          topic: {
            name: topic.name || text,
            difficulty_level: difficultyLevel,
            question_count: 5
          },
          group_id: Number(groupId)
        },
        abortController.signal // Pass the abort signal
      );

      // Check if request was aborted
      if (abortController.signal.aborted) {
        console.log("Sample questions request was cancelled");
        return;
      }

      if (response && response.questions) {
        setSampleQuestions(response.questions);
      } else {
        setSampleQuestions([]);
      }
    } catch (error: any) {
      // Don't show error if request was cancelled
      if (error.name === 'AbortError') {
        console.log("Sample questions request was cancelled");
        return;
      }
      console.error("Error fetching sample questions:", error);
      setSampleQuestions([]);
    } finally {
      // Only update loading state if this request wasn't cancelled
      if (!abortController.signal.aborted) {
        setSampleQuestionsLoading(false);
      }
      
      // Clear the ref if this was the current request
      if (abortControllerRef.current === abortController) {
        abortControllerRef.current = null;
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

  const handleSave = () => {
    if (!text.trim()) {
      toast({
          description: "Please enter a skill name.",
          variant: "destructive",
        });
      return;
    }
    setLoading(true);

    // Use sectionKey or id for identification
    const sectionId = topic.sectionKey || topic.id;

    // Prepare the updated topic data
    const updatedTopic: Partial<Topic> = {
      name: topic.name, // Keep the current name from topic
      custom_name: text, // Use the text from search input
      question_count: parseInt(selectedNoOfQuestions),
      difficulty_level: topic.difficulty_level
    };

    onSave(sectionId, updatedTopic);
    setLoading(false);
    setToggle(false);
  };

  const convertTopicsToValueLabel = (
    topics: Topic[]
  ): { value: string; label: string; total_no_of_questions: number }[] => {
    return topics
      .filter((topic) => topic.id !== undefined && topic.id !== null)
      .map((topic) => ({
        value: topic.id.toString(),
        label: topic.name || "",
        total_no_of_questions: topic.total_no_of_questions || 10
      }));
  };

  useEffect(() => {
    setAllTopics(allSkills);
    const data = convertTopicsToValueLabel(allSkills);

    const updatedData = data.filter(
      (item) => !addedData.some((added: any) => added.name === item.label)
    );

    setValueLabelArray(updatedData);
  }, [topic, addedData, allSkills]);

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
        console.log("Component unmounting, cancelling pending sample questions request");
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const filteredTopics = allTopics.filter((topic: any) =>
    topic.name.toLowerCase().includes(text.toLowerCase())
  );

  const generateQuestionOptions = () => {
    const totalQuestions = topic.total_no_of_questions || 10;
    return Array.from({ length: totalQuestions }, (_, i) => ({
      value: String(i + 1),
      label: i === 0 ? "1 Question" : `${i + 1} Questions`
    }));
  };

  // Handle difficulty change from slider
  const handleDifficultyChange = (value: number) => {
    onAssessmentDetailChange(
      topic.id || topic.sectionKey,
      "difficulty_level",
      value
    );

    if(!(topic.name || topic.custom_name)) {
      toast({
        description: "Enter a skill to fetch sample questions.",
        variant: "destructive",
      });
      return;
    }

    // Fetch new sample questions when difficulty changes
    if (toggle && showSampleQuestions && (topic.name || topic.custom_name)) {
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
      className={`p-1 py-2 md:p-4 rounded-lg ${hoveringOnThisSection && !toggle && "bg-gray-50"
        } ${toggle ? "border bg-gray-50 rounded-md" : ""} ${
        isDragging ? "z-50 shadow-2xl" : ""
      }`}
    >
      <header className="grid grid-cols-12 cursor-pointer" onClick={handleToggle}>
        <div className="col-span-9 md:col-span-6 flex items-center gap-2 md:gap-4">
          <div 
            className={`flex items-center select-none ${
              toggle ? "cursor-not-allowed opacity-50" : "cursor-grab active:cursor-grabbing"
            }`}
            {...(!toggle ? attributes : {})}
            {...(!toggle ? listeners : {})}
            style={{ touchAction: 'none' }}
            onClick={(e) => e.stopPropagation()} // Prevent section toggle when dragging
          >
              <EllipsisVertical className={`size-4 ${
                toggle ? "text-gray-300" : "text-gray-500 hover:text-gray-700"
              }`} />
              <EllipsisVertical className={`size-4 -ml-2 ${
                toggle ? "text-gray-300" : "text-gray-500 hover:text-gray-700"
              }`} />
          </div>
          <div>
            {toggle ? (
              <ChevronDownIcon
                className="cursor-pointer size-5"
                onClick={(e) => {
                  e.stopPropagation(); // Prevent double toggle
                  handleToggle();
                }}
              />
            ) : (
              <ChevronRightIcon
                className="cursor-pointer size-5"
                onClick={(e) => {
                  e.stopPropagation(); // Prevent double toggle
                  handleToggle();
                }}
              />
            )}
          </div>
          <div className="overflow-hidden">
   <p className="truncate text-sm md:text-base">{getSectionTitle(topic)}</p>
            {(topic.question_count || 0) > 0 ? (
              <p className="text-xs truncate">
                {topic.question_count || 10} questions
              </p>
            ) : (
              <p className="text-xs text-red-500 truncate">No Questions yet</p>
            )}
          </div>
        </div>
        <div className="col-span-2 md:col-span-2 flex gap-1 md:gap-4 items-center">
          <ClockIcon className="size-4 md:size-5 text-gray-400 flex-shrink-0" />
          <p className="text-gray-400 text-xs md:text-sm truncate">
            {topic && topic.question_count
              ? `${topic.question_count * 2 - 1} - ${topic.question_count * 2 + 1} mins`
              : "0 mins"}
          </p>
        </div>
        <div className="col-span-1 md:col-span-4 relative" onClick={(e) => e.stopPropagation()}>
          <TrashIcon
            className={`size-5 absolute top-2 right-0 text-gray-400 hover:text-red-400 cursor-pointer block ${
              (hoveringOnThisSection || toggle) ? '' : 'md:hidden'
            }`}
            onClick={() => {
              const updatedData = addedData.filter(
                (item: any) => {
                  // Remove by sectionKey if it exists, otherwise by id
                  if (topic.sectionKey) {
                    return item.sectionKey !== topic.sectionKey;
                  } else {
                    return item.id !== topic.id;
                  }
                }
              );
              setData(updatedData);
            }}
          />
        </div>
      </header>
      {toggle && (
        <div className="mt-4 px-2 pl-6 md:pl-20 md:px-20">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col">
              <span>Which skills do you ask questions on?</span>
              <input
                type="text"
                value={topic.name || ""}
                onChange={(e) =>
                  onAssessmentDetailChange(
                    topic.id || topic.sectionKey,
                    "name",
                    0,
                    e.target.value
                  )
                }
                className="w-full h-12 my-2 px-4 pl-2 py-3.5 border-zinc-200 rounded-lg shadow border"
                placeholder="Enter skill name"
              />
            </div>

            <NoOfQueDropdown
              title={"Number of questions?"}
              options={generateQuestionOptions()}
              selectedValue={selectedNoOfQuestions}
              Icon={ChartBarIcon}
              handleSelection={(value) => {
                setSelectedNoOfQuestions(value);
                onAssessmentDetailChange(
                  topic.id || topic.sectionKey,
                  "question_count",
                  parseInt(value)
                );
              }}
            />
          </div>
          <div className="flex flex-col gap-8">
            <SliderComponent
              max={10}
              value={difficulty}
              min={1}
              step={1}
              title={"Difficulty level"}
              onChange={handleDifficultyChange}
            />

            {/* Sample Questions Section */}
            {showSampleQuestions && (
              <div className="mb-4">
                <h3 className="text-lg font-medium mb-4">Sample Questions</h3>
                {sampleQuestionsLoading ? (
                  <div className="flex flex-col items-center justify-center py-8 px-4 bg-white rounded-lg border border-gray-200">
                    <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
                    <p className="text-gray-600 text-center">Loading Sample Questions</p>
                    <p className="text-gray-400 text-sm text-center mt-1">This will only take a few seconds...</p>
                  </div>
                ) : (
                  <div className="bg-white rounded-lg border border-gray-200 p-4">
                    {sampleQuestions.length > 0 ? (
                      <div className="space-y-3">
                        {sampleQuestions.map((question, index) => (
                          <div key={index} className="p-3 bg-gray-50 rounded-md text-sm text-gray-700">
                            {question}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 text-center py-4">No sample questions available</p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Keep the original Save button for backward compatibility - can be removed if auto-save is preferred */}
            {/* <div className="relative inline-block group">
              <Button
                disabled={loading}
                variant="cubic"
                className={`relative h-9 peer z-10 active:bg-[#F8F8F8] active:left-[0.18rem]  active:top-[0.18rem]  overflow-visible  border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white  border text-slate-800  `}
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
            </div> */}
          </div>
        </div>
      )}
    </div>
  );
};

export default Section;