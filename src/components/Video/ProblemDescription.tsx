
import { AssessmentDetailsData, InterviewDetailsData } from "@/services/interface";
import React from "react";

type QuestionContent = {
  type: string;
  value: string | Array<Example> | Array<string>;
};

type Example = {
  input: string;
  output: string;
  explanation?: string;
};

interface ProblemDescriptionProps {
  question?: QuestionContent[];
  questions: any | undefined;
  currentCodingQuestionIndex: number | undefined;
  interviewDetails?: InterviewDetailsData | null;
  assessmentDetails?: AssessmentDetailsData | null
}

const ProblemDescription: React.FC<ProblemDescriptionProps> = ({ question, questions, currentCodingQuestionIndex, interviewDetails, assessmentDetails }) => {
  if (!question || question.length === 0) {
    return <p>Loading problem description...</p>;
  }

  // console.log("Problem Description Data:", question);


  // Extract the title
  const titleObj = question.find(item => item.type === "title");
  const title = titleObj ? titleObj.value as string : "Problem";

  // Extract the description paragraphs
  const descriptionObjs = question.filter(item => item.type === "paragraph");

  // Extract examples
  const examplesObj = question.find(item => item.type === "example");
  const examples = examplesObj ? examplesObj.value as Array<Example> : [];

  // Extract constraints
  const constraintsObj = question.find(item => item.type === "constraint");
  const constraints = constraintsObj ? constraintsObj.value as Array<string> : [];

  return (
    // <div className="w-full h-full flex flex-col">
    //   {/* Problem Title */}
    //   <h1 className="text-2xl font-bold mb-4">{title}</h1>

    //   {/* Problem Description */}
    //   <div className="mb-6">
    //     {descriptionObjs.map((item, index) => (
    //       <p key={index} className="mb-3 text-gray-700">
    //         {item.value as string}
    //       </p>
    //     ))}
    //   </div>

    //   {/* Examples */}
    //   {examples.length > 0 && (
    //     <div className="mb-6">
    //       {/* <h2 className="text-lg font-semibold mb-2">Examples:</h2> */}
    //       {examples.map((example, index) => (
    //         <div key={index} className="mb-4 bg-gray-50 p-4 rounded-md">
    //           <h3 className="font-medium mb-2">Example {index + 1}:</h3>
    //           <div className="grid grid-cols-1 gap-3">
    //             <div className="flex">
    //               <span className="font-medium text-[12px] leading-4 tracking-wide">Input: </span>
    //               <span className="ml-2 text-[12px] leading-4 tracking-wide font-normal"><code>{example.input}</code></span>
    //             </div>
    //             <div>
    //               <p className="font-medium text-sm text-gray-700">Output:</p>
    //               <pre className="bg-gray-100 p-2 rounded mt-1 overflow-x-auto">
    //                 <code>{example.output}</code>
    //               </pre>
    //             </div>
    //             {example.explanation && (
    //               <div>
    //                 <p className="font-medium text-sm text-gray-700">Explanation:</p>
    //                 <p className="text-sm mt-1">{example.explanation}</p>
    //               </div>
    //             )}
    //           </div>
    //         </div>
    //       ))}
    //     </div>
    //   )}

    //   {/* Constraints */}
    //   {constraints.length > 0 && (
    //     <div className="mb-6">
    //       <h2 className="text-lg font-semibold mb-2">Constraints:</h2>
    //       <ul className="list-disc pl-6 space-y-1">
    //         {constraints.map((constraint, index) => (
    //           <li key={index} className="text-sm text-gray-700">{constraint}</li>
    //         ))}
    //       </ul>
    //     </div>
    //   )}
    // </div>
    <div className="w-full h-full flex flex-col px-1 py-6 mb-16">
      {/* Progress Indicator */}
      {questions &&
        typeof currentCodingQuestionIndex === 'number' &&
        currentCodingQuestionIndex >= 0 && (
          interviewDetails ? (
            <span className="text-blue-600 font-semibold text-sm mb-8">
              Question{' '}
              {Number(interviewDetails.question_count) + Number(currentCodingQuestionIndex) + 1 + 1} /
              {Number(interviewDetails.question_count) + Number(interviewDetails.coding_question_count) + 1}
            </span>
          )
            :
            assessmentDetails ? (
              <span className="text-blue-600 font-semibold text-sm mb-8">
                Question {Number(assessmentDetails.coding_question_count) - questions.length + Number(currentCodingQuestionIndex) + 1 + Number(assessmentDetails.question_count)} / {Number(assessmentDetails.question_count) + Number(assessmentDetails.coding_question_count)}
              </span>
            ) : (
              <span className="text-blue-600 font-semibold text-sm mb-8">
                Question {currentCodingQuestionIndex + 1} / {questions.length}
              </span>
            )
        )}


      {/* Problem Title */}
      <h1 className="text-3xl mb-4">{title}</h1>

      {/* Problem Description */}
      <div className="mb-4">
        {descriptionObjs.map((item, index) => (
          <p key={index} className="mb-2 text-base text-gray-900">
            {item.value as string}
          </p>
        ))}
      </div>

      {/* Examples */}
      {examples.length > 0 && (
        <div className="mb-4">
          {examples.map((example, index) => (
            <div key={index} className=" py-2 rounded-md">
              <h3 className="font-semibold text-base mb-2 text-gray-900">Example {index + 1}</h3>
              <div className="space-y-2 border-l-2 border-black pl-4">
                <div className="flex items-center">
                  <span className="font-medium text-gray-800 text-sm">Input:</span>
                  <span className="ml-2 text-sm text-gray-700 font-mono">{example.input}</span>
                </div>
                <div className="flex items-center">
                  <span className="font-medium text-gray-800 text-sm">Output:</span>
                  <span className="ml-2 text-sm text-gray-700 font-mono">{example.output}</span>
                </div>
                {example.explanation && (
                  <div>
                    <span className="font-medium text-gray-800 text-sm">Explanation:</span>
                    <span className="ml-2 text-sm text-gray-700">{example.explanation}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Constraints */}
      {constraints.length > 0 && (
        <div className="mb-4">
          <h2 className="text-lg font-semibold mb-2 text-gray-900">Constraints:</h2>
          <ul className="list-disc pl-6 space-y-1">
            {constraints.map((constraint, index) => (
              <li key={index} className="text-sm text-gray-800">{constraint}</li>
            ))}
          </ul>
        </div>
      )}
    </div>

  );
};

export default ProblemDescription;