import React, { useEffect, useState } from "react";
import { Separator } from "@/components/ui/separator";
import Customqstn from "../../components/customQstn";
import InterviewStructure from "../../components/interviewStructure";
import Codinground from "../../components/Interviewcodinground";
import { closestCenter, DndContext, DragEndEvent, KeyboardSensor, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";

interface CodingRoundState {
  enabled: boolean;
  questions: string;
  topics: string[];
  difficulty: number;
}

interface InterviewConfigurationsProps {
  onDetailChange: (detail: any) => void;
  isTechnicalRole: boolean;
  codingRound: CodingRoundState;
  setCodingRound: React.Dispatch<React.SetStateAction<CodingRoundState>>;
  customqstnEnabled: boolean;
  setcustomqstnEnabled: (val: boolean) => void;
  customQuestions: { question: string; answer: string; error: string }[];
  setCustomQuestions: React.Dispatch<React.SetStateAction<{ question: string; answer: string; error: string }[]>>;
  interviewStructure: any[];
  setInterviewStructure: React.Dispatch<React.SetStateAction<any[]>>;
  groupId: string;
}

const InterviewConfigurations: React.FC<InterviewConfigurationsProps> = ({
  onDetailChange,
  isTechnicalRole,
  codingRound,
  setCodingRound,
  customqstnEnabled,
  setcustomqstnEnabled,
  customQuestions,
  setCustomQuestions,
  interviewStructure,
  setInterviewStructure,
  groupId,
}) => {
  const [allTopics, setAllTopics] = useState<any[]>([]);
  const [numberOfQuestions, setNumberOfQuestions] = useState<number>(0);
  const [newSectionId, setNewSectionId] = useState<number | null>(null);
  
  useEffect(() => {
    const totalQuestions = interviewStructure.reduce(
      (sum, section) => sum + (section.number_of_questions || 0),
      0
    );
    setNumberOfQuestions(totalQuestions);

    const topics = interviewStructure.map((section) => section.topic_name).filter(Boolean);
    const maxDifficulty = Math.max(...interviewStructure.map((section) => section.difficulty_level || 1), 1);
    const difficultyMap: Record<number, string> = { 1: "easy", 2: "medium", 3: "hard" };
    const difficulty = difficultyMap[maxDifficulty] || "easy";
    const duration = totalQuestions;

    const interviewDetail = {
      topics,
      difficulty,
      duration,
    };

    const formattedSkills = interviewStructure.map((section) => ({
      name: section.topic_name,
      difficulty_level: section.difficulty_level,
      question_count: section.number_of_questions,
    }));

    onDetailChange({
      ...interviewDetail,
      skills: formattedSkills,
    });
  }, [interviewStructure, onDetailChange]);

  const addNewSection = () => {
    const newSectionKey = Math.floor(100000 + Math.random() * 900000);
    const newSection = {
      sectionKey: newSectionKey,
      topic_name: "",
      number_of_questions: 0,
      difficulty_level: 1,
      total_no_of_questions: 0,
    };
    setInterviewStructure([...interviewStructure, newSection]);
    setNewSectionId(newSectionKey);
  };

  const handleSaveSection = (sectionKey: number, updatedData: any) => {
    setInterviewStructure((prev) =>
      prev.map((section) =>
        section.sectionKey === sectionKey ? { ...section, ...updatedData } : section
      )
    );
  };

  const handleDeleteSection = (sectionKey: number) => {
    setInterviewStructure((prev) => prev.filter((section) => section.sectionKey !== sectionKey));
  };


   const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

   const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setInterviewStructure((items) => {
        const oldIndex = items.findIndex((item) => item.sectionKey === active.id);
        const newIndex = items.findIndex((item) => item.sectionKey === over.id);

        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  return (
    <div className="flex justify-center w-full">
      <div className="mt-8 flex flex-col w-2/3">
        <div className="flex gap-4 p-2 bg-white shadow-sm border rounded-md">
          <div className="flex items-center gap-4">
            <p>Assessment duration:</p>
            <p className="text-gray-500">{numberOfQuestions * 2} mins</p>
          </div>
          <Separator orientation="vertical" className="h-full text-gray-500" />
          <div className="flex items-center gap-4">
            <p>Questions:</p>
            <p className="text-gray-500">{numberOfQuestions} questions</p>
          </div>
        </div>
        <div className="flex flex-col gap-4 mt-8 px-4 py-6 bg-white shadow-sm border rounded-md">
          <div className="flex items-center justify-between">
            <p className="text-xl font-bold">
              AI Interview Structure {"(" + interviewStructure?.length + ")"}
            </p>
            <p
              className="text-blue-500 text-sm cursor-pointer"
              onClick={addNewSection}
            >
              Add New +
            </p>
          </div>
          <div>
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext
                items={interviewStructure.map((topic) => topic.sectionKey)}
                strategy={verticalListSortingStrategy}
              >
                {interviewStructure?.map((topic) => (
                  <InterviewStructure
                    key={topic.sectionKey}
                    sectionKey={topic.sectionKey}
                    topic_name={topic.topic_name}
                    difficulty_level={topic.difficulty_level}
                    number_of_questions={topic.number_of_questions}
                    allTopics={allTopics}
                    total_no_of_questions={topic.total_no_of_questions}
                    onSave={handleSaveSection}
                    onDelete={handleDeleteSection}
                    isOpen={topic.sectionKey === newSectionId}
                  />
                ))}
              </SortableContext>
            </DndContext>
          </div>
        </div>
        <Customqstn
          customqueBtn={setcustomqstnEnabled}
          value={customqstnEnabled}
          onQuestionChange={setCustomQuestions}
          customQuestions={customQuestions}
        />
        {isTechnicalRole && (
          <Codinground
            value={codingRound.enabled}
            settingDataFunction={(enabled) => setCodingRound((prev) => ({ ...prev, enabled }))}
            setSelectedQuestions={(questions) => setCodingRound((prev) => ({ ...prev, questions }))}
            setSelectedTopics={(topics) => setCodingRound((prev) => ({ ...prev, topics }))}
            setDifficultyLevel={(difficulty) => setCodingRound((prev) => ({ ...prev, difficulty }))}
          />
        )}
      </div>
    </div>
  );
};

export default InterviewConfigurations;
