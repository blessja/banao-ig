"use client";
import React, { useState, useEffect, use, useRef } from "react";
import Section from "./section";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";
import {
  closestCenter,
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import Codinground from "./CodingRound";
import Customqstn from "../../editInterview/components/CustomQuestion";
import { ChevronDown, Play } from "lucide-react";

interface Topic {
  id: number;
  name: string;
  difficulty_level: number;
  question_count: number;
  total_no_of_questions?: number;
  custom_name?: string;
  sectionKey?: number;
}

interface CustomQuestion {
  question: string;
  answer: string;
  error: string;
}

interface Props {
  codingDetails: any;
  allSkills: any;
  topics: Topic[];
  role_id: number | undefined;
  onUpdateCoding: any;
  onUpdateInterview: (updatedData: Topic[]) => void;
  isTechnical?: boolean;
  setSkills: React.Dispatch<React.SetStateAction<Topic[]>>;
  onUpdateNumberOfQuestions: (count: number) => void;
  customQuestions?: CustomQuestion[];
  onUpdateCustomQuestions?: (questions: CustomQuestion[]) => void;
  voiceGender: string;
  setVoiceGender: (gender: string) => void;
}

const Question: React.FC<Props> = ({
  onUpdateCoding,
  codingDetails,
  allSkills,
  topics,
  role_id,
  isTechnical,
  onUpdateInterview,
  setSkills,
  onUpdateNumberOfQuestions,
  customQuestions = [],
  onUpdateCustomQuestions,
  voiceGender,
  setVoiceGender,
}) => {
  // Audio sample paths (served from public/interview/audio/)
  const AUDIO_SAMPLE_PATHS: Record<string, string> = {
    male: "/interview/audio/male.mp3",
    female: "/interview/audio/female.mp3",
  };

  // Play button animation state
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Play sample audio for selected gender (use prop)
  const handlePlaySample = React.useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    const gender = voiceGender || "female";
    const audio = new window.Audio(
      AUDIO_SAMPLE_PATHS[gender] || AUDIO_SAMPLE_PATHS.female
    );
    audioRef.current = audio;
    setIsPlaying(true);
    audio.play();
    audio.onended = () => setIsPlaying(false);
    audio.onerror = () => setIsPlaying(false);
  }, [voiceGender]);
  // const [data, setData] = useState<Topic[]>(topics);
  const [filterSkills, setFilterSkills] = useState<Topic[]>(allSkills);
  const [newSectionId, setNewSectionId] = useState<number | null>(null);
  const [numberOfQuestions, setNumberOfQuestions] = useState<number>(0);
  const [codingQuestionExists, setCodingQuestionExists] = useState<boolean>(
    () => {
      return !!codingDetails?.topic && codingDetails.topic.length > 0;
    }
  );

  const [customQuestionsData, setCustomQuestionsData] =
    useState<CustomQuestion[]>(customQuestions);
  const [customQuestionEnabled, setCustomQuestionEnabled] = useState<boolean>(
    customQuestions.length > 0
  );

  useEffect(() => {
    if (codingDetails?.topic?.length > 0 && !codingQuestionExists) {
      setCodingQuestionExists(true);
    }
  }, [codingDetails]);

  // Custom Questions handlers
  const handleCustomQuestionChange = (questions: CustomQuestion[]) => {
    setCustomQuestionsData(questions);
    if (onUpdateCustomQuestions) {
      onUpdateCustomQuestions(questions);
    }
  };

  const handleCustomQuestionToggle = (enabled: boolean) => {
    setCustomQuestionEnabled(enabled);
  };

  // Update custom questions when prop changes
  useEffect(() => {
    const normalizedQuestions = customQuestions.map((q) => ({
      ...q,
      error: q.error || "",
    }));
    setCustomQuestionsData(normalizedQuestions);
    setCustomQuestionEnabled(customQuestions.length > 0);
  }, [customQuestions]);

  const addNewSection = () => {
    const newSectionKey = Math.floor(100000 + Math.random() * 900000);

    const newSection: Topic = {
      id: newSectionKey,
      sectionKey: newSectionKey,
      name: "",
      question_count: 3,
      difficulty_level: 1,
      total_no_of_questions: 10,
    };

    setSkills([...allSkills, newSection]);
    setNewSectionId(newSectionKey);
  };

  const handleInterviewDetailChange = (
    id: number,
    field: string,
    value: number,
    text?: string
  ) => {
    if (field === "difficulty_level") {
      setSkills((prevData) =>
        prevData.map((section) =>
          section.id === id || section.sectionKey === id
            ? { ...section, [field]: value }
            : section
        )
      );
    } else if (field === "name" && text !== undefined) {
      setSkills((prevData) =>
        prevData.map((section) =>
          section.id === id || section.sectionKey === id
            ? { ...section, name: text, custom_name: text }
            : section
        )
      );
    } else if (field === "question_count") {
      setSkills((prevData) =>
        prevData.map((section) =>
          section.id === id || section.sectionKey === id
            ? { ...section, question_count: value }
            : section
        )
      );
    }
  };

  const handleSave = (
    sectionKey: number,
    updatedTopic: Partial<Topic>,
    custom_name?: string
  ) => {
    const updatedData = allSkills.map((section: Topic) =>
      section.sectionKey === sectionKey
        ? {
            ...section,
            ...updatedTopic,
          }
        : section
    );
    setSkills(updatedData);
    onUpdateInterview(updatedData);
  };

  useEffect(() => {
    onUpdateInterview(allSkills);

    if (allSkills?.length > 0) {
      let temp = 0;
      allSkills.map((section: Topic) => {
        const questionCount = section.question_count || 0;
        temp += Number(questionCount);
      });
      setNumberOfQuestions(temp);
      onUpdateNumberOfQuestions(temp);
    }
  }, [allSkills, onUpdateInterview, onUpdateNumberOfQuestions]);

  const [initialCodingTopics, setInitialCodingTopics] = useState<any>([]);

  useEffect(() => {
    setInitialCodingTopics(
      codingDetails && codingDetails.topic && codingDetails.topic.length > 0
        ? () => {
            let temp: any = [];
            codingDetails.topic.map((skill: any) => {
              temp.push(skill.id);
            });
            return temp;
          }
        : []
    );
  }, [codingDetails]);

  useEffect(() => {
    setFilterSkills(allSkills);
  }, [allSkills]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    setSkills((items) => {
      const activeIndex = items.findIndex(
        (item) => String(item.sectionKey || item.id) === String(active.id)
      );
      const overIndex = items.findIndex(
        (item) => String(item.sectionKey || item.id) === String(over.id)
      );

      if (activeIndex === -1 || overIndex === -1) {
        return items;
      }

      const newOrder = arrayMove(items, activeIndex, overIndex);

      onUpdateInterview(newOrder);

      return newOrder;
    });
  };

  const sortableItems = allSkills.map((item: Topic) =>
    String(item.sectionKey || item.id)
  );
  console.log(customQuestions);

  return (
    <div className="flex justify-center w-full bg-gray-50">
      <div className="mt-2 md:mt-8 flex flex-col gap-3 md:gap-8 w-full md:w-2/3 p-4 md:p-0">
        <div className="hidden md:flex gap-4 p-2 bg-white shadow-sm border rounded-md">
          <div className="flex items-center gap-4">
            <p>Interview duration :</p>
            <p className="text-gray-500">
              {numberOfQuestions * 2 +
                Number(codingDetails.no_of_questions) * 3 +
                customQuestions.filter(
                  (q) => q.question.trim() !== "" || q.answer.trim() !== ""
                ).length *
                  2}{" "}
              mins
            </p>
          </div>
          <Separator orientation="vertical" className="h-full text-gray-500" />
          <div className="flex items-center gap-4">
            <p>Questions :</p>
            <p className="text-gray-500">
              {Number(numberOfQuestions) +
                Number(codingDetails.no_of_questions) +
                customQuestions.filter(
                  (q) => q.question.trim() !== "" || q.answer.trim() !== ""
                ).length}{" "}
              questions
            </p>
          </div>
        </div>

        {/* Voice Customisation Section */}
        <div className="p-4 bg-white rounded-lg border border-gray-200 flex flex-col gap-2.5">
          <div className="flex flex-col gap-2">
            <h3 className="text-slate-800 text-2xl font-bold font-inter">
              Voice Customisation
            </h3>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <p className="text-black text-base font-normal font-inter">
                Pick Your Preferred Interview Voice
              </p>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <select
                    className="appearance-none px-4 py-2 pr-10 bg-white rounded-md border border-gray-200 text-black text-base font-normal font-inter focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    value={voiceGender}
                    onChange={(e) => setVoiceGender(e.target.value)}
                  >
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 pointer-events-none" />
                </div>
                <button
                  type="button"
                  className={`w-8 h-8 flex items-center justify-center bg-white rounded border border-gray-200 hover:bg-gray-50 transition-colors ${
                    isPlaying ? "animate-pulse ring-2 ring-blue-400" : ""
                  }`}
                  onClick={handlePlaySample}
                  aria-label="Play sample voice"
                  disabled={isPlaying}
                >
                  <Play
                    className={`w-4 h-4 ${
                      isPlaying
                        ? "text-blue-600 fill-blue-600"
                        : "text-black fill-black"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 px-4 py-6 bg-white shadow-sm border rounded-md">
          <div className="flex items-center justify-between">
            <p className="text-xl font-bold">
              Sections {"(" + allSkills?.length + ")"}
            </p>
            <p
              className="text-blue-500 text-sm font-semibold cursor-pointer"
              onClick={addNewSection}
            >
              Add New +
            </p>
          </div>
          <div>
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={sortableItems}
                strategy={verticalListSortingStrategy}
              >
                {allSkills?.map((topic: Topic, index: number) => (
                  <Section
                    setThisTopicId={(newId: number) => {
                      const updatedData = allSkills.map(
                        (section: Topic, i: number) =>
                          i === index ? { ...section, id: newId } : section
                      );
                      setSkills(updatedData);
                    }}
                    codingDetails={codingDetails}
                    allSkills={filterSkills}
                    difficulty={topic?.difficulty_level || 1}
                    sectionKey={topic.sectionKey || topic.id}
                    key={String(topic.sectionKey || topic.id)}
                    topic={topic}
                    token=""
                    addedData={allSkills}
                    setData={setSkills}
                    isOpen={topic.id === newSectionId}
                    onInterviewDetailChange={handleInterviewDetailChange}
                    onSave={handleSave}
                  />
                ))}
              </SortableContext>
            </DndContext>
            {isTechnical && (
              <Codinground
                value={codingQuestionExists}
                settingDataFunction={setCodingQuestionExists}
                initialDifficulty={codingDetails?.difficulty}
                initialQuestions={codingDetails?.no_of_questions}
                initialTopics={initialCodingTopics || []}
                setDifficultyLevel={onUpdateCoding?.handleCodingDifficulty}
                setSelectedTopics={(e: any) =>
                  onUpdateCoding?.handleCodingTopics(e)
                }
                setSelectedQuestions={onUpdateCoding?.handleCodingQuestions}
                setCodingDetailsExists={
                  onUpdateCoding?.handleCodingDetailsExists
                }
              />
            )}

            {/* Custom Questions Section */}
            <div className="mb-6">
              <Customqstn
                value={customQuestionEnabled}
                onQuestionChange={handleCustomQuestionChange}
                customQuestions={customQuestionsData}
                customqueBtn={handleCustomQuestionToggle}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Question;
