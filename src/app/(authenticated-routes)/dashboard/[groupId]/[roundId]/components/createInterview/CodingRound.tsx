import SecondaryDropdown from "@/components/Dropdown/SecondaryDropdown";
import SecondaryDropdown2 from "@/components/Dropdown/SecondaryDropdown2";
import SliderComponent from "@/components/Slider/SliderComponent2";
import { getCodingTopics } from "@/services/topic";
import {
  ChartBarIcon,
  CodeBracketIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { init } from "next/dist/compiled/webpack/webpack";
import React, { useEffect, useState } from "react";

interface CodingroundProps {
  value: boolean;
  settingDataFunction?: (value: boolean) => void;
  setSelectedQuestions?: (value: string) => void;
  setSelectedTopics: any; //(values: string[]) => void
  setDifficultyLevel?: (value: number) => void;
  setCodingDetailsExists: (value: boolean) => void;
  initialTopics?: any;
  initialQuestions?: string;
  initialDifficulty?: number;
}

interface ToggleSwitchProps {
  value: boolean;
  onChange: (isChecked: boolean) => void;
}

const Codinground: React.FC<CodingroundProps> = ({
  value,
  settingDataFunction,
  setSelectedQuestions,
  setSelectedTopics,
  setDifficultyLevel,
  setCodingDetailsExists,
  initialTopics = [],
  initialQuestions = "1",
  initialDifficulty = 1,
}) => {
  const [isChecked, setIsChecked] = useState(value);
  const [selectedQuestions, setSelectedQuestionsState] =
    useState<string>(initialQuestions);
  const [selectedTopics, setSelectedTopicsState] =
    useState<string[]>(initialTopics);
  const [difficulty, setDifficulty] = useState<number>(initialDifficulty);
  const [codingTopics, setCodingTopics] = useState<any>([]);

  useEffect(() => {
    setSelectedQuestionsState(initialQuestions);
    setSelectedTopicsState(initialTopics);
    setDifficulty(initialDifficulty);
  }, [initialTopics, initialQuestions, initialDifficulty]);

  let fetchCodingTopics = async () => {
    let data = await getCodingTopics();
    data = data?.topics.map((ele: any) => {
      return { label: ele.topic_name, value: ele.id };
    });
    setCodingTopics(data);
  };

  useEffect(() => {
    fetchCodingTopics();
  }, []);

  useEffect(() => {
    setIsChecked(value);
  }, [value]);

  const handleToggleChange = (isChecked: boolean) => {
    setIsChecked(isChecked);
    settingDataFunction?.(isChecked);
    setCodingDetailsExists(isChecked);

    if (!isChecked) {
      setSelectedTopicsState([]);
      setSelectedTopics([]);
      setSelectedQuestionsState("0");
      setSelectedQuestions!("0");
    } else {
      setSelectedQuestionsState("1");
      setSelectedQuestions!("1");
    }
  };

  const handleQuestionsChange = (value: string) => {
    setSelectedQuestionsState(value);
    setSelectedQuestions?.(value);
  };

  const handleTopicsChange = (values: string[]) => {
    setSelectedTopicsState(values);

    const selectedTopics = values
      .map((ele: string) => {
        const topic = codingTopics.find((topic: any) => topic.value === ele);
        return topic
          ? {
              id: topic.value,
              topic_name: topic.label,
            }
          : null;
      })
      .filter(Boolean);

    setSelectedTopics(selectedTopics);
  };

  const handleDifficultyChange = (value: number) => {
    let difficultyLevel = 1;
    switch (value) {
      case 0:
        difficultyLevel = 1;
        break;
      case 50:
        difficultyLevel = 2;
        break;
      case 100:
        difficultyLevel = 3;
        break;
    }
    setDifficulty(difficultyLevel);
    setDifficultyLevel?.(difficultyLevel);
  };

const handleTopicRemove = (topicToRemove: any) => {
  const updatedTopicIds = selectedTopics.filter((topicId) => topicId !== topicToRemove);
  
  setSelectedTopicsState(updatedTopicIds);
  
  const updatedTopicObjects = updatedTopicIds
    .map((topicId: string) => {
      const topic = codingTopics.find((topic: any) => topic.value === topicId);
      return topic ? {
        id: topic.value,
        topic_name: topic.label,
      } : null;
    })
    .filter(Boolean); 
  
  setSelectedTopics(updatedTopicObjects);
};
  useEffect(() => {
    setCodingDetailsExists(value);
  }, [value, setCodingDetailsExists]);

  return (
    <div className="flex justify-center w-full mb-8">
      <div className="flex flex-col mt-8 bg-white shadow-sm border rounded-md p-4 md:p-6 w-full">
        <div className="py-4 flex justify-between items-center">
          <p className="font-bold text-[20px]">Coding Round</p>
          <SwitchComponent
            value={isChecked ?? false}
            onChange={handleToggleChange}
          />
        </div>
        {isChecked && (
          <div className="mt-4 p-0 md:p-4 rounded-md">
            <div className="mb-4">
              <SecondaryDropdown2
                title="Topics"
                options={codingTopics}
                selectedValues={selectedTopics}
                handleSelection={handleTopicsChange}
                Icon={CodeBracketIcon}
              />
              <div className="mt-2">
                <div className="flex flex-wrap gap-2">
                  {selectedTopics.map((topic: any, index: number) => {
                    const matchedTopic = codingTopics.find(
                      (codingTopic: any) => codingTopic.value === topic
                    );
                    return (
                      <span
                        key={topic}
                        className="px-2 py-1 bg-blue-100 text-blue-900 rounded-full text-sm flex items-center"
                      >
                        <div className="flex items-center">
                          {matchedTopic?.label || "Unknown"}
                          <XMarkIcon
                            className="h-[1rem] w-[1rem] ml-2 cursor-pointer"
                            onClick={() => handleTopicRemove(topic)}
                          />
                        </div>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="mb-4">
              <SecondaryDropdown
                title="Number of Questions"
                options={[
                  { value: "1", label: "1 Question" },
                  { value: "2", label: "2 Questions" },
                  { value: "3", label: "3 Questions" },
                  { value: "4", label: "4 Questions" },
                  { value: "5", label: "5 Questions" },
                ]}
                selectedValue={selectedQuestions}
                handleSelection={(value) => handleQuestionsChange(value[0])}
                Icon={ChartBarIcon}
              />
            </div>
            {/* <SliderComponent
              title={"Difficulty level"}
              // value={0}
              value={ difficulty === 1 ? 0 : difficulty === 2 ? 50 : difficulty === 3 ? 100 : 0}
              onChange={handleDifficultyChange}
              step={50}
              min={0}
              max={100}
            /> */}
          </div>
        )}
      </div>
    </div>
  );
};

const SwitchComponent: React.FC<ToggleSwitchProps> = ({ value, onChange }) => {
  const handleToggle = () => {
    const newValue = !value;
    onChange(newValue);
  };

  return (
    <div className="inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        checked={value}
        onChange={() => {}} // Prevent default behavior
        className="sr-only peer"
      />
      <div
        className="relative w-14 h-7 bg-gray-200 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all dark:border-gray-600 peer-checked:bg-black"
        onClick={handleToggle}
      ></div>
    </div>
  );
};

export default Codinground;