import React, { Dispatch, SetStateAction, useState } from 'react';
import { Plus, Check, Trash2 } from 'lucide-react';

interface DefaultLanguages {
  english: boolean;
  hindi: boolean;
}

interface PreferredLanguage {
  id: number;
  name: string;
  checked: boolean;
}

interface CustomQuestion {
  id: number;
  question: string;
  expectedAnswer: string;
}

type DefaultLanguageKey = keyof DefaultLanguages;

interface Props {
  defaultLanguages: DefaultLanguages;
  setDefaultLanguages: Dispatch<SetStateAction<DefaultLanguages>>;
  preferredLanguages: PreferredLanguage[];
  setPreferredLanguages: Dispatch<SetStateAction<PreferredLanguage[]>>;
  customQuestions: CustomQuestion[];
  setCustomQuestions: Dispatch<SetStateAction<CustomQuestion[]>>;
}

const LanguageSelectionForm: React.FC<Props> = ({
  defaultLanguages,
  customQuestions,
  preferredLanguages,
  setCustomQuestions,
  setDefaultLanguages,
  setPreferredLanguages
}) => {
  const handleDefaultLanguageChange = (language: DefaultLanguageKey): void => {
    setDefaultLanguages(prev => ({
      ...prev,
      [language]: !prev[language]
    }));
  };

  const handlePreferredLanguageChange = (id: number): void => {
    setPreferredLanguages(prev =>
      prev.map(lang =>
        lang.id === id ? { ...lang, checked: !lang.checked } : lang
      )
    );
  };

  const handleCustomQuestionChange = (
    id: number,
    field: keyof CustomQuestion,
    value: string
  ): void => {
    setCustomQuestions(prev =>
      prev.map(q =>
        q.id === id ? { ...q, [field]: value } : q
      )
    );
  };

  const addMoreQuestion = (): void => {
    const newId = Math.max(...customQuestions.map(q => q.id), 0) + 1;
    setCustomQuestions(prev => [
      ...prev,
      { id: newId, question: '', expectedAnswer: '' }
    ]);
  };

  const deleteQuestion = (id: number): void => {
    setCustomQuestions(prev => prev.filter(q => q.id !== id));
  };

  return (
    <div className="w-full max-w-6xl mx-auto bg-white p-8">
      <div className="space-y-12">
        {/* Language Selection Section */}
        <div className='border border-[#ECEDEF] p-4 rounded-md'>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Language Selection</h2>
          
          <div className="grid grid-cols-4 gap-4">
            {/* Dynamic Default Languages */}
            {Object.entries(defaultLanguages).map(([key, value]) => (
              <div
                key={key}
                onClick={() => handleDefaultLanguageChange(key as DefaultLanguageKey)}
                className="bg-white border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                    value 
                      ? 'border-gray-300' 
                      : 'border-gray-300'
                  }`}
                  style={value ? { backgroundColor: '#7ba8fb', borderColor: '#7ba8fb' } : {}}
                  >
                    {value && <Check size={14} className="text-white" />}
                  </div>
                  <span className="text-gray-800 font-medium">
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </span>
                </div>
              </div>
            ))}

            {/* Preferred Languages */}
            {preferredLanguages.map((language) => (
              <div
                key={language.id}
                onClick={() => handlePreferredLanguageChange(language.id)}
                className="bg-white border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                    language.checked 
                      ? 'border-gray-300' 
                      : 'border-gray-300'
                  }`}
                  style={language.checked ? { backgroundColor: '#7ba8fb', borderColor: '#7ba8fb' } : {}}
                  >
                    {language.checked && <Check size={14} className="text-white" />}
                  </div>
                  <span className="text-gray-800 font-medium">{language.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Questions Section */}
        <div className='border border-[#ECEDEF] p-4 rounded-md'>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Custom questions</h2>
          
          <div className="space-y-8">
            {customQuestions.map((question, index) => (
              <div key={question.id} className="relative border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors group">
                <button
                  onClick={() => deleteQuestion(question.id)}
                  className="absolute top-4 right-4 text-red-500 hover:text-red-700 transition-colors p-1 opacity-0 group-hover:opacity-100"
                  type="button"
                >
                  <Trash2 size={18} />
                </button>
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-900">Questions {index + 1}</h3>
                  <div>
                    <input
                      type="text"
                      placeholder="Question"
                      value={question.question}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                        handleCustomQuestionChange(question.id, 'question', e.target.value)
                      }
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-base"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-base font-medium text-gray-900 mb-3">
                      Expected answer*
                    </label>
                    <textarea
                      placeholder="Expected answer"
                      value={question.expectedAnswer}
                      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => 
                        handleCustomQuestionChange(question.id, 'expectedAnswer', e.target.value)
                      }
                      rows={4}
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none text-base"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 flex justify-end">
            <button
              onClick={addMoreQuestion}
              type="button"
              className="text-blue-600 hover:text-blue-700 font-medium transition-colors flex items-center text-base"
            >
              Add more question
              <Plus size={20} className="ml-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelectionForm;