"use client";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import {
  checkRun,
  checkSubmit,
  getLanguage,
  ideRun,
  ideSubmit,
} from "@/services/Ide";
import {
  faCheckCircle,
  faTimesCircle,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import classNames from "classnames";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Button from "../Button/Button";
import Editor from "./Editor";
import ProblemDescription from "./ProblemDescription";
import TestCases from "./TestCases";
import { CustomSpinner } from "@/svg";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import LanguageSelector from "./LanguageSelector";
import { useRouteSentry } from "@/hooks/useRouteSentry";
import { openDialog } from "@/store/slices/popupSlice";
import { useDispatch } from "react-redux";
import { AssessmentDetailsData } from "@/services/interface";
import { toast } from "../ui/use-toast";

interface LanguageOption {
  id: number;
  name: string;
  // Add other properties as needed
}

const IDE = ({
  questions,
  setAllOver,
  interviewToken,
  codingQuestionsIndex,
  setCodingQuestionsIndex,
  setActiveTab,
  code,
  setCode,
  assessmentDetails
}: {
  questions?: any[];
  setAllOver?: (val: boolean) => void;
  interviewToken?: string;
  codingQuestionsIndex?: number;
  setCodingQuestionsIndex?: React.Dispatch<React.SetStateAction<number>>;
  setActiveTab?: React.Dispatch<React.SetStateAction<string>>;
  code: string;
  setCode: React.Dispatch<React.SetStateAction<string>>;
  assessmentDetails: AssessmentDetailsData | null
}) => {
  const [result, setResult] = useState<any>([]);
  const [resultStatus, setResultStatus] = useState("");
  const [casesResult, setCasesResult] = useState<any>([]);
  // const [code, setCode] = useState("");
  const [compileError, setCompileError] = useState("");
  const router = useRouter();
  const [isWaiting, setIsWaiting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [languages, setLanguages] = useState<LanguageOption[]>([]);
  const { captureRouteError } = useRouteSentry('/start-interview');
  const dispatch = useDispatch()


  const [currentQuestion, setCurrentQuestion] = useState<any>();
  const [selectedLanguageIndex, setSelectedLanguageIndex] = useState(0);

  useEffect(() => {
    if (questions !== undefined && codingQuestionsIndex !== undefined) {
      setCurrentQuestion(questions[codingQuestionsIndex]);
      // setSelectedLanguageIndex(0);
    }
  }, [questions, codingQuestionsIndex]);

  useEffect(() => {
    if (currentQuestion?.driver && currentQuestion.driver.length > 0) {
      const languageIndex = Math.min(
        selectedLanguageIndex,
        currentQuestion.driver.length - 1
      );
      let code = base64ToText(currentQuestion.driver[languageIndex].code);
      setCasesResult(currentQuestion?.testcase);
      // setCode(code);
      setResultStatus("");
    }
  }, [codingQuestionsIndex, currentQuestion, selectedLanguageIndex]);

  function textToBase64(text: string) {
    return btoa(encodeURIComponent(text).replace(/%([0-9A-F]{2})/g, (match, p1) => {
      return String.fromCharCode(parseInt(p1, 16));
    }));
  }

  function base64ToText(base64: any) {
    try {
      return atob(base64);
    } catch (error) {
      // toast && toast({
      //   variant: "destructive",
      //   description: "Invalid base64 string. Could not decode.",
      // });
      return "";
    }
  }

  const handleRunClick = async () => {
    setIsWaiting(true);
    if (code == "") {
      toast({
        variant: "destructive",
        description: "can not be empty",
      });
      setIsWaiting(false)
      return;
    }
    try {
      const base64Code = textToBase64(code);
      let inputStr = "";
      const input = currentQuestion.testcase.forEach(
        (ele: any) => (inputStr = inputStr + "\n" + ele.input)
      );
      const inputBase64 = textToBase64(input);
      let body = {
        code: base64Code,
        // language_id: currentQuestion.driver[selectedLanguageIndex].id,
        language_id: languages[selectedLanguageIndex].id,
        input: inputBase64,
        testcases: currentQuestion?.testcase,
      };
      const data = await ideRun(body);

      if (data) {
        const parsedData = JSON.parse(data.body);
        await checkCodeRun(
          parsedData?.submission_tokens,
          currentQuestion?.testcase
        );
      } else {
        setIsWaiting(false)
      }
    } catch (error) {
      captureRouteError(error, {
        action: "ide Run",
        currentQuestion,
        questionsLength: questions?.length
      });
      setIsWaiting(false);
      console.error("Error running the code:", error);
    }
  };

  const checkCodeRun = async (submission_token: string, testcase: any) => {
    let checkInterval: any;
    try {
      let body = {
        submission_tokens: submission_token,
        testcases: testcase,
      };
      checkInterval = setInterval(async () => {
        const checkData = await checkRun(body);
        if (!checkData) {
          setIsWaiting(false);
        }
        clearInterval(checkInterval);
        if (checkData.coding_details) {
          setResult(checkData);
          setCasesResult(checkData?.coding_details?.results);
          setResultStatus(checkData?.coding_details?.status);
          // console.warn("resultttt Checkdata", checkData);
          setIsWaiting(false);
        }
      }, 1000);
    } catch (error) {
      captureRouteError(error, {
        action: "check run",
        currentQuestion,
        questionsLength: questions?.length
      });
      setIsWaiting(false);
      clearInterval(checkInterval);
      console.error("Error checking the run status:", error);
    }
  };

  const [panelSize, setPanelSize] = useState(55);
  const handlePanelResize = (size: any) => {
    setPanelSize(size);
  };
  const checkCodeSubmit = async (tokens: []) => {
    let checkInterval: any;
    try {
      checkInterval = setInterval(async () => {
        let body = {
          submission_tokens: tokens,
          question_id: currentQuestion.id,
        };
        const checkData = await checkSubmit(body, interviewToken ?? "");

        if (checkData.message) {
          // console.warn("checkdataaaaaaaa", checkData);
          if (checkData.coding_details.status === "pass") {
            if (
              typeof codingQuestionsIndex === "number" &&
              codingQuestionsIndex < (questions?.length ?? 0) - 1
            ) {
              setCode("");
              setResult("");
              if (setCodingQuestionsIndex)
                setCodingQuestionsIndex((prev) => prev + 1);
              setLoading(false);
            } else {
              // console.log("ended");
              setAllOver?.(true);
              setActiveTab?.("completed");
            }
          } else if (checkData.coding_details.status === "fail") {
            setResult(checkData);
            setResultStatus(checkData.coding_details.status);
            setLoading(false);
            setCasesResult(checkData?.results);

          }
          if (checkData.coding_details.status === "fail" || checkData.coding_details.status === "error") {
            dispatch(openDialog({
              title: "Some test cases failed. Are you sure you want to continue?",
              description: "Submitting a solution with failed test cases may reduce your final score. Review your output and try again if needed.",
              cancelButtonText: "Check failed test cases",
              confirmButtonText: "Submit Anyway",
              dialogVariant: "submit"
            }));
          }
        }
        clearInterval(checkInterval);
      }, 3000);
    } catch (error) {
      captureRouteError(error, {
        action: "checkCodeSubmit",
        token: interviewToken,
        currentQuestionId: currentQuestion?.id
      });
      setLoading(false);
      clearInterval(checkInterval);
      console.error("Error checking the submit status:", error);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    if (code == "") {
      toast({
        variant: "destructive",
        description: "can not be empty",
      });
      setLoading(false)
      return;
    }
    try {
      const base64Code = textToBase64(code);
      let inputStr = "";
      const input = currentQuestion.testcase.forEach(
        (ele: any) => (inputStr = inputStr + "\n" + ele.input)
      );
      const inputBase64 = textToBase64(input);
      let body = {
        code: base64Code,
        // language_id: currentQuestion.driver[selectedLanguageIndex].id,
        language_id: languages[selectedLanguageIndex].id,
        question_id: currentQuestion.id,
      };
      const data = await ideSubmit(body, interviewToken ?? "");

      if (data.statuscode === 200) {
        let tokens = data && data.body ? JSON.parse(data.body) : [];
        await checkCodeSubmit(tokens.submission_tokens);
      } else {
        console.error("Submission failed");
      }
    } catch (error) {
      captureRouteError(error, {
        action: "handleSubmit",
        token: interviewToken,
        currentQuestionId: currentQuestion?.id
      });
      setLoading(false);
      console.error("Error submitting the code:", error);
    } finally {
    }
  };

  useEffect(() => {
    if (setAllOver && codingQuestionsIndex === questions?.length) {
      setAllOver(true);

    }
    if (setActiveTab && codingQuestionsIndex === questions?.length) {
      setActiveTab("completed");

    }
  }, [codingQuestionsIndex, questions?.length, setAllOver, setActiveTab]);

  useEffect(() => {
    const fetchLanguages = async () => {
      if (interviewToken) {
        try {
          const response = await getLanguage(interviewToken);
          console.log("languages", response);
          if (response.languages) {
            setLanguages(response.languages);
          }
        } catch (error) {
          captureRouteError(error, {
            action: "fetchLanguages",
            token: interviewToken,
          });
          console.error("Error fetching languages:", error);
        }
      }
    };

    fetchLanguages();
  }, [interviewToken]);

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newIndex = parseInt(e.target.value);
    setSelectedLanguageIndex(newIndex);
  };

  return (
    <div className="h-[89dvh] w-[98dvw] flex flex-col overflow-hidden mt-1 m-auto">
      <div className="flex-1 bg-neutral-50 overflow-hidden">
        <ResizablePanelGroup
          direction="horizontal"
          className="h-full rounded-lg border overflow-hidden"
        >

          <ResizablePanel defaultSize={40} minSize={20}>
            <div className="flex h-full p-6 overflow-auto">
              <ProblemDescription question={currentQuestion?.question} questions={questions} currentCodingQuestionIndex={codingQuestionsIndex} assessmentDetails={assessmentDetails} />
            </div>
          </ResizablePanel>
          <ResizableHandle className="w-2 " withHandle />
          <ResizablePanel defaultSize={60} minSize={20}>

            <LanguageSelector
              languages={
                languages.length > 0 ? languages : []
              }
              selectedLanguageIndex={selectedLanguageIndex}
              onLanguageChange={handleLanguageChange}
            />
            <ResizablePanelGroup
              direction="vertical"
              className="h-[calc(100%-35px)] overflow-hidden"
            >
              <ResizablePanel
                defaultSize={55}
                minSize={20}
                onResize={handlePanelResize}
              >
                <div className="flex flex-col h-full overflow-hidden">
                  <Editor code={code} setCode={setCode} token={interviewToken} assessmentDetails={assessmentDetails}/>
                </div>
              </ResizablePanel>


              <ResizableHandle className="h-2" withHandle />
              <ResizablePanel defaultSize={45} minSize={20}>
                {/* <div
                  className="nav  w-full p-1"
                  style={{ flex: "none" }}
                >
                  Testcases
                </div> */}
                <div className="flex flex-col h-[calc(100%-25px)] overflow-auto">
                  {/* {resultStatus && (
                    <div
                      className={classNames(
                        "flex items-center font-semibold p-2",
                        {
                          "text-green-500": resultStatus === "pass",
                          "text-red-500": resultStatus === "fail",
                        }
                      )}
                    >
                      <FontAwesomeIcon
                        icon={
                          resultStatus === "pass"
                            ? (faCheckCircle as IconProp)
                            : (faTimesCircle as IconProp)
                        }
                        className="mr-2"
                      />
                      {resultStatus === "pass" ? "Accepted" : "Rejected"}
                    </div>
                  )} */}
                  <div className="flex-1 overflow-auto">
                    <TestCases
                      result={result}
                      cases={casesResult}
                      compile_error={compileError}
                      handleRunClick={handleRunClick}
                      handleSubmit={handleSubmit}
                      loading={loading}
                      isWaiting={isWaiting}
                      panelSize={panelSize}
                    />
                  </div>
                </div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
};

export default IDE;