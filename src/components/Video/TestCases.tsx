import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useEffect, useState } from "react";
import Button from "../Button/Button";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import error_icon from "@/assets/interview/icons/error.svg"
import { CustomSpinner } from "@/svg";
import { Play } from "lucide-react";
import Image from "next/image";

const TestCases = ({
  result,
  cases,
  compile_error,
  handleSubmit,
  handleRunClick,
  loading,
  isWaiting,
  panelSize
}: {
  result: any;
  cases: any;
  compile_error: any;
  handleSubmit: () => void;
  handleRunClick: () => void;
  loading: boolean;
  isWaiting: boolean;
  panelSize: number
}) => {
  function base64ToText(input: string) {
    if (!input) return '';

    // First try to decode as base64
    try {
      const decoded = atob(input);
      // If successful and makes sense, return decoded
      return decoded;
    } catch {
      // If base64 decoding fails, return as plain text
      return input;
    }
  }

  const defaultCase = "case1";
  const [activeTab, setActiveTab] = useState(defaultCase);

  // Get current case based on active tab
  const getCurrentCase = () => {
    const caseIndex = parseInt(activeTab.replace('case', '')) - 1;
    return cases[caseIndex];
  };

  const currentCase = getCurrentCase();

  useEffect(() => {
    console.log("cases", cases)
    console.log("current cases", currentCase)
  }, [cases])

  return (
    <div className="w-full h-full bg-white relative flex flex-col pb-10">
      {/* Fixed header with title and buttons */}
      <div className="flex-shrink-0 flex justify-between items-center p-5 pb-0">
        <h3 className="text-lg font-medium text-[#8F949F]">Test cases</h3>
        <div className="flex gap-1">
          <Button
            // variant="secondary"
            IconClass="w-4 h-4"
            className="w-32 h-9 rounded-lg py-2 px-10 gap-1 bg-blue-600 text-white"
            onClick={handleRunClick}
          >
            {isWaiting ? (
              <div className="flex justify-center items-center h-[18px]">
                <CustomSpinner />
              </div>
            ) : (
              <div className="flex gap-2 items-center ">
                <Play width={20} height={20} />
                <p className=" font-normal">Run</p>
              </div>
            )}
          </Button>

          <button
            onClick={handleSubmit}
            className="w-32 h-9 rounded-lg py-2 px-10 mx-2 gap-1 text-black border border-black font-normal bg-white items-center flex justify-center"
          >
            {loading ? (
              <div className="flex justify-center items-center h-[18px]">
                <CustomSpinner />
              </div>
            ) : (
              "Submit"
            )}
          </button>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-5 pt-4">
        {/* Status */}
        <div className="mb-4">

          {/* Dynamic Status indicator based on current tab */}
          {currentCase && (
            <div className="flex items-center mb-4">
              {currentCase?.status === "passed" ? (
                <>
                  <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center mr-2">
                    <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-green-600 font-medium">Accepted</span>
                </>
              ) : currentCase?.status != null || currentCase?.status != undefined ? (
                <>
                  <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center mr-2">
                    <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-red-600 font-medium">Rejected</span>
                </>
              ) : null}
              {currentCase?.status && (
                <span className="text-gray-500 ml-4">
                  {/* Runtime: {currentCase.status === "passed" ? (currentCase?.time * 1000 + " ms" || 'N/A') : 'N/A'} */}
                </span>
              )}
            </div>
          )}
        </div>

        <Tabs defaultValue={defaultCase} value={activeTab} onValueChange={setActiveTab} className="w-[400px]">
          <TabsList className="bg-white">
            {cases?.map((testCase: any, index: number) => (
              <TabsTrigger
                key={index}
                value={`case${index + 1}`}
                // className="bg-white rounded-lg mr-3 data-[state=active]:bg-[#F6F6F7] data-[state=active]:text-black"
                className={
                  testCase.status === "passed" || testCase.status === "failed"
                    ? "data-[state=active]:border data-[state=active]:border-blue-600 font-normal text-[#1A2233] rounded-lg mr-3 px-6 py-2.5"
                    : "bg-white rounded-lg mr-3 px-6 py-2.5 data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                }
              >
                {testCase?.status === "passed" ? (
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                ) : testCase?.status === "failed" ? (
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-2" />
                ) : null}
                Case {index + 1}
              </TabsTrigger>
            ))}
          </TabsList>

          {cases?.map((testCase: any, index: number) => (
            <TabsContent key={index} value={`case${index + 1}`}>

              {
                testCase.status == "passed" ?
                  (<div className="font-semibold">
                    <div className="text-md font-normal mt-4 mb-1 text-black">Input:</div>
                    <div className="whitespace-pre-wrap w-full cursor-text rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 ">
                      {base64ToText(testCase?.input)}
                    </div>

                    {(testCase.output || testCase.error) && (
                      <>
                        <div className="text-md font-normal mt-4 mb-1 text-black">
                          Output:
                        </div>
                        <div className="whitespace-pre-wrap w-full cursor-text rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 ">
                          {testCase.status === "error"
                            ? base64ToText(testCase.error || "")
                            : base64ToText(testCase.output || "")}
                        </div>
                      </>
                    )}
                  </div>)
                  : testCase.status == "failed" ?

                    (<div className="font-normal">
                      <div className="text-md mt-4 text-black">Input:</div>
                      <div className="whitespace-pre-wrap w-full cursor-text rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 ">
                        {base64ToText(testCase?.input)}
                      </div>


                      <>
                        <div className="text-md mt-4 text-black">
                          Output:
                        </div>
                        <div className="whitespace-pre-wrap w-full cursor-text rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 ">
                          {base64ToText(testCase.output)}
                        </div>
                        <div className="text-md mt-4 text-black">
                          Expected Output:
                        </div>
                        <div className="whitespace-pre-wrap w-full cursor-text rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 ">
                          {base64ToText(testCase.expected_output)}
                        </div>
                      </>

                    </div>) :

                    testCase.status == "error" ?
                      (<div className="font-normal">
                        <div className="text-md mt-4 text-black">Input:</div>
                        <div className="whitespace-pre-wrap w-full cursor-text rounded-lg border border-gray-200 px-4 py-2.5 text-gray-800 ">
                          {base64ToText(testCase?.input)}
                        </div>
                        <>

                          <div className="flex gap-2 text-md mt-4 text-red-700">
                            <Image src={error_icon} alt="error logo" width={20} height={20} />
                            Runtime Error
                          </div>
                          <p className=" bg-white text-red-700">
                            {base64ToText(testCase.error)}
                          </p>
                        </>

                      </div>) :

                      (<div className="font-normal">
                        <div className="text-md mt-4 text-black">Input:</div>
                        <div className="whitespace-pre-wrap w-full cursor-text rounded-lg border border-gray-200 p-4 text-gray-800 bg-gray-50">
                          {base64ToText(testCase?.input)}
                        </div>

                        <div className="text-md mt-4 text-black">
                          Output:
                        </div>
                        <div className="whitespace-pre-wrap w-full cursor-text rounded-lg border border-gray-200 p-4 text-gray-800 bg-gray-50">
                          {base64ToText(testCase.output || "")}
                        </div>
                      </div>)
              }
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
};

export default TestCases;