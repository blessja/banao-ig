"use client";
import React, { useState, useEffect, Dispatch } from "react";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";
import { ChevronDown, Play } from "lucide-react";



// DnD Kit imports
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import Customqstn from "../customQstn";
import Section from "./section";
import Codinground from "./CodingRound";

interface Topic {
  id: number;
  name: string;
  difficulty_level: number;
  question_count: number;
  total_no_of_questions?: number;
  custom_name?: string;
  sectionKey?: number;
}

interface Props {
  codingDetails: any;
  codingRoundEnabled: boolean;
  setCodingRoundEnabled: Dispatch<React.SetStateAction<boolean>>;
  allSkills: any;
  topics: Topic[];
  role_id: number | undefined;
  onUpdateCoding: any;
  onUpdateAssessment: (updatedData: Topic[]) => void;
  isTechnical?: boolean;
  setSkills : React.Dispatch<React.SetStateAction<Topic[]>>;
  customqstnEnabled: boolean;
  setcustomqstnEnabled: (val: boolean) => void;
  customQuestions: { question: string; answer: string; error: string }[];
  setCustomQuestions: React.Dispatch<React.SetStateAction<{ question: string; answer: string; error: string }[]>>;
  onUpdateNumberOfQuestions: (count: number) => void;
  voiceGender: string;
  setVoiceGender: (gender: string) => void;
}

const InterviewQuestions: React.FC<Props> = ({
  onUpdateCoding,
  codingDetails,
  codingRoundEnabled,
  setCodingRoundEnabled,
  customqstnEnabled,
  setcustomqstnEnabled,
  customQuestions,
  setCustomQuestions,
  allSkills,
  topics,
  role_id,
  isTechnical,
  setSkills,
  onUpdateAssessment,
  onUpdateNumberOfQuestions,
  voiceGender,
  setVoiceGender
}) => {
  // const [data, setData] = useState<Topic[]>(topics);
  const [filterSkills, setFilterSkills] = useState<Topic[]>(allSkills);
  const [newSectionId, setNewSectionId] = useState<number | null>(null);
  const [numberOfQuestions, setNumberOfQuestions] = useState<number>(0);
  const { toast } = useToast();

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

  const handleAssessmentDetailChange = (
    id: number,
    field: string,
    value: number,
    text?: string
  ) => {
if (field === "difficulty_level") {
  setSkills((prevData) =>
    prevData.map((section) =>
      (section.id === id || section.sectionKey === id)
        ? { ...section, [field]: value }
        : section
    )
  );

}else if (field === "name" && text !== undefined) {
      setSkills((prevData) =>
        prevData.map((section) =>
          section.id === id
            ? { ...section, name: text, custom_name: text }
            : section
        )
      );
    } else if (field === "question_count") {
      setSkills((prevData) =>
        prevData.map((section) =>
          section.id === id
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
    const updatedData = allSkills.map((section : Topic) =>
      section.sectionKey === sectionKey
        ? {
          ...section,
          ...updatedTopic,
        }
        : section
    );
    setSkills(updatedData);
    onUpdateAssessment(updatedData);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      setSkills((items) => {
        const oldIndex = items.findIndex((item) => 
          String(item.sectionKey || item.id) === String(active.id)
        );
        const newIndex = items.findIndex((item) => 
          String(item.sectionKey || item.id) === String(over?.id)
        );

        const newOrder = arrayMove(items, oldIndex, newIndex);
        onUpdateAssessment(newOrder); 
        return newOrder;
      });
    }
  };

  const [initialCodingDetails, setInitialCodingDetails] =
    useState<any>(codingDetails);

  useEffect(() => {
    setInitialCodingDetails(codingDetails);
  }, [codingDetails]);

  useEffect(() => {
    console.log(initialCodingDetails);
  }, [initialCodingDetails]);

  useEffect(() => {
    onUpdateAssessment(allSkills);

    if (allSkills?.length > 0) {
      let temp = 0;
      allSkills.map((section : Topic) => {
        const questionCount = section.question_count || 0;
        temp += Number(questionCount);
      });
      setNumberOfQuestions(temp);
      onUpdateNumberOfQuestions(temp);
    }
  }, [allSkills, onUpdateAssessment, onUpdateNumberOfQuestions]);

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

  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audioEl = document.getElementById("voice-audio") as HTMLAudioElement | null;
    if (!audioEl) return;
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    audioEl.addEventListener("play", handlePlay);
    audioEl.addEventListener("pause", handlePause);
    audioEl.addEventListener("ended", handlePause);
    return () => {
      audioEl.removeEventListener("play", handlePlay);
      audioEl.removeEventListener("pause", handlePause);
      audioEl.removeEventListener("ended", handlePause);
    };
  }, [voiceGender]);

  return (
    <div className="flex justify-center items-center w-full bg-gray-50">
      <div className="mt-2 md:mt-8 flex flex-col gap-3 w-full md:w-2/3 p-4 md:p-0">
        <div className="hidden md:flex gap-4 p-2 bg-white shadow-sm border rounded-md">
          <div className="flex items-center gap-4">
            <p>Interview duration :</p>
            <p className="text-gray-500">{numberOfQuestions * 2 + (Number(codingDetails.no_of_questions) * 3) + (customQuestions.filter(
          (q) => q.question.trim() !== "" || q.answer.trim() !== ""
        ).length * 2)} mins</p>
          </div>
          <Separator orientation="vertical" className="h-full text-gray-500" />
          <div className="flex items-center gap-4">
            <p>Questions :</p>
            <p className="text-gray-500">{Number(numberOfQuestions) + Number(codingDetails.no_of_questions) + customQuestions.filter(
          (q) => q.question.trim() !== "" || q.answer.trim() !== ""
        ).length} questions</p>
          </div>
        </div>

        {/* Voice Customisation Section */}
        <div className="p-4 bg-white rounded-lg border border-gray-200 flex flex-col gap-2.5">
          <div className="flex flex-col gap-2">
            <h3 className="text-slate-800 text-2xl font-bold font-inter">Voice Customisation</h3>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <p className="text-black text-base font-normal font-inter">Pick Your Preferred Interview Voice</p>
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
                  className={`w-8 h-8 flex items-center justify-center bg-white rounded border border-gray-200 hover:bg-gray-50 transition-colors ${isPlaying ? "animate-pulse ring-2 ring-blue-400" : ""}`}
                  onClick={() => {
                    const audioEl = document.getElementById("voice-audio") as HTMLAudioElement | null;
                    if (audioEl) {
                      audioEl.currentTime = 0;
                      audioEl.play();
                    }
                  }}
                  aria-label="Play sample voice"
                  disabled={isPlaying}
                >
                  <Play className={`w-4 h-4 ${isPlaying ? "text-blue-600 fill-blue-600" : "text-black fill-black"}`} />
                </button>
                <audio
                  id="voice-audio"
                  src={voiceGender === "male" ? "/interview/audio/male.mp3" : "/interview/audio/female.mp3"}
                  preload="auto"
                  style={{ display: "none" }}
                />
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
                items={allSkills.map((item : Topic)=> String(item.sectionKey || item.id))}
                strategy={verticalListSortingStrategy}
              >
                {allSkills?.map((topic : Topic, index : number) => (
                  <Section
                    setThisTopicId={(newId: number) => {
                      const updatedData = allSkills.map((section : Topic, i : number) =>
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
                    onAssessmentDetailChange={handleAssessmentDetailChange}
                    onSave={handleSave}
                  />
                ))}
              </SortableContext>
            </DndContext>

            <Customqstn
              customqueBtn={setcustomqstnEnabled}
              value={customqstnEnabled}
              onQuestionChange={setCustomQuestions}
              customQuestions={customQuestions}
            />

            {isTechnical && ( 
              <Codinground
                value={codingRoundEnabled}
                settingDataFunction={setCodingRoundEnabled}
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewQuestions;