import { Input } from "@/components/ui/input";
import { Trash, TrashIcon } from "lucide-react";
import React, { useEffect, useState } from "react";

interface CustomqstnProps {
  value: boolean;
  onQuestionChange: (questions: Question[]) => void;
  customQuestions: Question[];
  customqueBtn: any;
}

interface ToggleSwitchProps {
  value: boolean;
  onChange: (isChecked: boolean) => void;
}

interface Question {
  question: string;
  answer: string;
  error: string;
}

const Customqstn: React.FC<CustomqstnProps> = ({
  value,
  onQuestionChange,
  customQuestions,
  customqueBtn,
}) => {
  const [isChecked, setIsChecked] = useState(value);
  const [questions, setQuestions] = useState<Question[]>([]);

  useEffect(() => {
    setIsChecked(value);
  }, [value]);

  const handleQuestionChange = (newQuestions: Question[]) => {
    setQuestions(newQuestions);
    onQuestionChange(newQuestions);
  };

  const handleToggleChange = (isChecked: boolean) => {
    setIsChecked(isChecked);
    customqueBtn(isChecked);

    if (isChecked) {
      const newQuestions = [{ question: "", answer: "", error: "" }];
      handleQuestionChange(newQuestions);
    } else {
      handleQuestionChange([]);
    }
  };

  useEffect(() => {
    setQuestions(customQuestions);
  }, [customQuestions]);

  const handleAddMore = () => {
    const newQuestions = [
      ...questions,
      { question: "", answer: "", error: "" },
    ];
    handleQuestionChange(newQuestions);
  };

  const handelDeleteQuestion = (index: number) => {
    const newQuestions = questions.filter((_, i) => i !== index);
    handleQuestionChange(newQuestions);
  };

  return (
    <div className="flex justify-center w-full">
      <div className="flex flex-col mt-8 bg-white shadow-sm border rounded-md p-6 w-full">
        <div className="py-4 flex justify-between items-center">
          <p className="font-bold text-[20px]">Custom Questions</p>
          <SwitchComponent value={isChecked} onChange={handleToggleChange} />
        </div>
        {isChecked && questions.length > 0 && (
          <div className="p-4 rounded-md">
            {questions.map((questionData, index) => (
              <div key={index} className="mb-[30px] relative">
                <TrashIcon
                  onClick={() => handelDeleteQuestion(index)}
                  className="text-red-400 w-5 h-5 absolute top-0 right-0 cursor-pointer"
                />
                <div className="w-full ">
                  <div className="">
                    <p className="mb-2">Question {index + 1}</p>
                  </div>
                  <Input
                    type="text"
                    id={`question-${index}`}
                    placeholder="Custom Question"
                    value={questionData.question}
                    onChange={(e) => {
                      const newQuestions = [...questions];
                      newQuestions[index].question = e.target.value;
                      newQuestions[index].error = "";
                      handleQuestionChange(newQuestions);
                    }}
                  />
                </div>
                <div className="w-full mt-2">
                  <div className="mb-2">
                    <p>Expected Answer*</p>
                  </div>
                  <Input
                    type="text"
                    id={`answer-${index}`}
                    placeholder="Expected Answer"
                    value={questionData.answer}
                    onChange={(e) => {
                      const newQuestions = [...questions];
                      newQuestions[index].answer = e.target.value;
                      newQuestions[index].error = "";
                      handleQuestionChange(newQuestions);
                    }}
                  />
                </div>
                {questionData.error && (
                  <p className="text-xs text-red-500">{questionData.error}</p>
                )}
              </div>
            ))}
            <div className="flex justify-end">
              <button
                onClick={handleAddMore}
                className="text-blue-500 text-xs font-semibold"
              >
                Add more question +
              </button>
            </div>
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
    <label className="inline-flex items-center cursor-pointer">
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
    </label>
  );
};

export default Customqstn;
