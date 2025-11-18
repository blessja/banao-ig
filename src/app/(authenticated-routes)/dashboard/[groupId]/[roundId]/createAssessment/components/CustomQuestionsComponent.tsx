import React, { useState } from 'react';

// Types
interface Question {
  id: number;
  question: string;
  options: string[];
  multipleChoice: boolean;
  selectedOptions: number[];
}

interface SwitchComponentProps {
  value: boolean;
  onChange: (value: boolean) => void;
}
interface ValidationState {
  isEligible: boolean;
  message: string;
}

interface MainComponentProps {
  isChecked: boolean;
  setIsChecked: React.Dispatch<React.SetStateAction<boolean>>;
  questions: Question[];
  setQuestions: React.Dispatch<React.SetStateAction<Question[]>>;
  validationState: ValidationState;
  setValidationState: React.Dispatch<React.SetStateAction<ValidationState>>;
}
// Switch Component

const SwitchComponent: React.FC<SwitchComponentProps> = ({ value, onChange }) => {
  const handleToggle = () => {
    const newValue = !value;
    onChange(newValue);
  };

  return (
    <div className="inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        checked={value}
        onChange={() => {}}
        className="sr-only peer"
      />
      <div
        className={`relative w-11 h-6 rounded-full peer transition-colors duration-200 ease-in-out ${
          value ? 'bg-black' : 'bg-gray-200'
        }`}
        onClick={handleToggle}
      >
        <div
          className={`absolute top-0.5 left-0.5 bg-white border border-gray-300 rounded-full h-5 w-5 transition-transform duration-200 ease-in-out ${
            value ? 'transform translate-x-5' : ''
          }`}
        />
      </div>
    </div>
  );
};

const CustomQuestionsComponent: React.FC<MainComponentProps> = ({
  isChecked,
  setIsChecked,
  questions,
  setQuestions,
  validationState,
  setValidationState
}) => {
 
  // Validation function
  const validateQuestions = (): void => {
    if (!isChecked || questions.length === 0) {
      setValidationState({ isEligible: true, message: "" });
      return;
    }

    for (let i = 0; i < questions.length; i++) {
      const question = questions[i];
      
      // Check if question text is empty
      if (!question.question.trim()) {
        setValidationState({ 
          isEligible: false, 
          message: `Question ${i + 1}: Question text cannot be empty` 
        });
        return;
      }

      // Check if any option is empty
      const emptyOptionIndex = question.options.findIndex(option => !option.trim());
      if (emptyOptionIndex !== -1) {
        setValidationState({ 
          isEligible: false, 
          message: `Question ${i + 1}: Option ${emptyOptionIndex + 1} cannot be empty` 
        });
        return;
      }

      // Check if at least one option is selected
      if (question.selectedOptions.length === 0) {
        setValidationState({ 
          isEligible: false, 
          message: `Question ${i + 1}: At least one option must be selected as correct answer` 
        });
        return;
      }
    }

    setValidationState({ isEligible: true, message: "" });
  };

  const handleToggleChange = (value: boolean): void => {
    setIsChecked(value);
    
    // Auto populate empty question when switch is turned on and no questions exist
    if (value && questions.length === 0) {
      const newQuestion: Question = {
        id: Date.now(),
        question: "",
        options: ["", "", "", ""],
        multipleChoice: false,
        selectedOptions: []
      };
      setQuestions([newQuestion]);
    }
    
    // Validate after toggle
    setTimeout(() => validateQuestions(), 0);
  };

  const updateQuestion = (questionId: number, field: keyof Question, value: any): void => {
    setQuestions(questions.map(q => 
      q.id === questionId ? { ...q, [field]: value } : q
    ));
    
    // Validate after update
    setTimeout(() => validateQuestions(), 0);
  };

  const updateOption = (questionId: number, optionIndex: number, value: string): void => {
    setQuestions(questions.map(q => 
      q.id === questionId 
        ? { 
            ...q, 
            options: q.options.map((opt, idx) => 
              idx === optionIndex ? value : opt
            )
          }
        : q
    ));
    
    // Validate after update
    setTimeout(() => validateQuestions(), 0);
  };

  const addOption = (questionId: number): void => {
    setQuestions(questions.map(q => 
      q.id === questionId 
        ? { ...q, options: [...q.options, ""] }
        : q
    ));
    
    // Validate after update
    setTimeout(() => validateQuestions(), 0);
  };

  const removeOption = (questionId: number, optionIndex: number): void => {
    setQuestions(questions.map(q => 
      q.id === questionId 
        ? { 
            ...q, 
            options: q.options.filter((_, idx) => idx !== optionIndex),
            selectedOptions: q.selectedOptions.filter(selected => selected !== optionIndex)
              .map(selected => selected > optionIndex ? selected - 1 : selected)
          }
        : q
    ));
    
    // Validate after update
    setTimeout(() => validateQuestions(), 0);
  };

  const removeQuestion = (questionId: number): void => {
    setQuestions(questions.filter(q => q.id !== questionId));
    
    // Validate after update
    setTimeout(() => validateQuestions(), 0);
  };

  const addQuestion = (): void => {
    const newQuestion: Question = {
     id: Date.now(),
      question: "",
      options: ["", "", "", ""],
      multipleChoice: false,
      selectedOptions: []
    };
    setQuestions([...questions, newQuestion]);
    
    // Validate after update
    setTimeout(() => validateQuestions(), 0);
  };

  const handleOptionSelect = (
    questionId: number, 
    optionIndex: number, 
    multipleChoice: boolean, 
    currentSelected: number[]
  ): void => {
    let newSelected: number[];
    if (multipleChoice) {
      newSelected = currentSelected.includes(optionIndex)
        ? currentSelected.filter(i => i !== optionIndex)
        : [...currentSelected, optionIndex];
    } else {
      newSelected = [optionIndex];
    }
    updateQuestion(questionId, 'selectedOptions', newSelected);
  };

  return (
    <div className="flex justify-center w-full mb-8">
      <div className="flex flex-col mt-8 bg-white shadow-sm border rounded-md p-4 md:p-6 w-full">
        <div className="py-4 flex justify-between items-center">
          <p className="font-bold text-lg md:text-[20px]">Custom questions</p>
          <SwitchComponent
            value={isChecked ?? false}
            onChange={handleToggleChange}
          />
        </div>
        {isChecked && (
          <div className="mt-4 p-0 md:p-4 rounded-md">
            <div className="space-y-4 md:space-y-6">
              {questions.map((question: Question, index: number) => (
                <div key={question.id} className="border border-gray-200 rounded-lg group">
                  <div className="px-3 md:px-6 py-3 md:py-4 border-b border-gray-200">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <h3 className="text-base md:text-lg font-medium text-gray-900">
                        Question {index + 1}
                      </h3>
                      <div className="flex items-center justify-between sm:justify-end gap-3">
                        <span className="text-xs md:text-sm text-gray-600">
                          {question.multipleChoice ? "Multiple choice" : "Multiple correct"}
                        </span>
                        <div className="flex items-center gap-2">
                          <SwitchComponent
                            value={question.multipleChoice}
                            onChange={(value: boolean) => updateQuestion(question.id, 'multipleChoice', value)}
                          />
                          <button
                            onClick={() => removeQuestion(question.id)}
                            className="text-red-500 hover:text-red-700 p-1 block sm:hidden md:group-hover:block md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200"
                          >
                            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-3 md:px-6 py-3 md:py-4 space-y-4">
                    <div>
                      <input
                        type="text"
                        placeholder="Question"
                        value={question.question}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateQuestion(question.id, 'question', e.target.value)}
                        className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
                      />
                    </div>

                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                        <label className="text-xs md:text-sm font-medium text-gray-700">
                          Expected answer*
                        </label>
                        <button
                          onClick={() => addOption(question.id)}
                          className="text-blue-600 text-xs md:text-sm font-medium hover:text-blue-700 self-start sm:self-auto"
                        >
                          Add option +
                        </button>
                      </div>

                      <div className="space-y-2 md:space-y-3">
                        {question.options.map((option: string, optionIndex: number) => (
                          <div
                            key={optionIndex}
                            className="flex items-center gap-2 md:gap-3 p-2 md:p-3 border border-gray-200 rounded-lg group/option"
                          >
                            <div className="flex-shrink-0">
                              {question.multipleChoice ? (
                                <input
                                  type="checkbox"
                                  checked={question.selectedOptions.includes(optionIndex)}
                                  onChange={() => handleOptionSelect(question.id, optionIndex, question.multipleChoice, question.selectedOptions)}
                                  className="w-3 h-3 md:w-4 md:h-4 text-blue-600 border-gray-300 rounded"
                                />
                              ) : (
                                <input
                                  type="radio"
                                  name={`question_${question.id}`}
                                  checked={question.selectedOptions.includes(optionIndex)}
                                  onChange={() => handleOptionSelect(question.id, optionIndex, question.multipleChoice, question.selectedOptions)}
                                  className="w-3 h-3 md:w-4 md:h-4 text-blue-600 border-gray-300"
                                />
                              )}
                            </div>

                            <input
                              type="text"
                              placeholder={`Option ${optionIndex + 1}`}
                              value={option}
                              onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateOption(question.id, optionIndex, e.target.value)}
                              className="flex-1 px-2 md:px-3 py-1 md:py-2 border-0 focus:outline-none bg-transparent text-sm md:text-base"
                            />

                            {question.options.length > 2 && (
                              <button
                                onClick={() => removeOption(question.id, optionIndex)}
                                className="text-red-500 hover:text-red-700 p-1 flex-shrink-0 block sm:hidden md:group-hover/option:block md:opacity-0 md:group-hover/option:opacity-100 transition-opacity duration-200"
                              >
                                <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end mt-4 md:mt-6">
              <button
                onClick={addQuestion}
                className="text-blue-600 text-xs md:text-sm font-medium hover:text-blue-700"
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

export default CustomQuestionsComponent;