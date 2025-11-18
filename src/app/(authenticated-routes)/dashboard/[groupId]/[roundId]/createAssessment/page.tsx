"use client";
import Button from "@/components/Button/Button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Round } from "@/lib/interfaces";
import { createManualAssessment } from "@/services/assessment";
import { getAllHiring, getSingleHiring } from "@/services/hiring";
import {
  addHiring,
  setHiringGroups,
  updateHiring,
  updateRound,
} from "@/store/slices/hiringSlice";
import { MainState } from "@/store/store";
import { CustomSpinner, RippleLoader } from "@/svg";
import { ChevronDownIcon, PencilSquareIcon } from "@heroicons/react/24/outline";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateSelectedRound } from "@/store/slices/siteSlice";
import { useToast } from "@/components/ui/use-toast";
import { getSkills } from "@/services/createAiInterview";
import Questions from "../components/components/questions";
import Settings from "../components/settings";
import CheatingAction from "../components/CheatingAction";
import { getCodingTopics } from "@/services/topic";
import CheatingDetection from "../components/CheatingDetection";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface Topic {
  id: number;
  name: string;
  difficulty_level: number;
  question_count: number;
  total_no_of_questions?: number;
  custom_name?: string;
  sectionKey?: number;
}
interface Question {
  id: number;
  question: string;
  options: string[];
  multipleChoice: boolean;
  selectedOptions: number[];
}
interface ValidationState {
  isEligible: boolean;
  message: string;
}
interface InputQuestion {
  id: number;
  question: string;
  options: string[];
  multipleChoice: boolean;
  selectedOptions: number[];
}

interface TextItem {
  type: "text";
  value: string;
}

interface OutputQuestion {
  topic_name: string;
  type: "Single Correct" | "Multiple Correct";
  question: TextItem[];
  options: TextItem[];
  answer: number[];
  candidate_answer: number[];
  difficulty: number;
}

interface TransformedResult {
  custome_questions: OutputQuestion[];
}
const Page: React.FC = () => {
  const router = useRouter();
  const params = useParams();
  let rawGroupId = params.groupId;
  const groupId =
    rawGroupId === undefined
      ? undefined
      : Array.isArray(rawGroupId)
      ? rawGroupId[0]
      : rawGroupId;
  const lastSegment = params.manualOrAi;
  const dispatch = useDispatch();
  const { toast } = useToast();
  const site = useSelector((state: MainState) => state.siteSlice);
  const allHirings = useSelector((state: MainState) => state.hiringSlice);

  const [allSkills, setAllSkills] = useState<Topic[]>([]);
  // const [codingDetails, setCodingDetails] = useState<any>([]);
  const [codingDetailsExists, setCodingDetailsExists] = useState(true);

  const [loading, setLoading] = useState([false, false]);
  const [selectedRoundNumber, setSelectedRoundNumber] = useState<number>(-1);
  const [cheatingAction, setCheatingAction] = useState<string>("warning");
  const [assessmentData, setAssessmentData] = useState<Topic[]>([]);
  const [IsTechnicalRole, setIsTechnicalRole] = useState(false);
  const [codingRoundEnabled, setCodingRoundEnabled] = useState(false);
  const [codingData, setCodingData] = useState({
    no_of_questions: 0,
    topic: [],
    difficulty: 1,
  });

  const [validationState, setValidationState] = useState<ValidationState>({
    isEligible: true,
    message: "",
  });
  const { selectedRound } = useSelector((state: MainState) => state.siteSlice);
  const [isCheckedCustom, setIsCheckedCustom] = useState<boolean>(false);
  const [questions, setQuestions] = useState<Question[]>([]);

  useEffect(() => {}, [codingData]);

  const [settingData, setsettingData] = useState([true]);

  const [settingDetection, setSettingDetection] = useState([
    true,
    true,
    true,
    true,
    true,
    false,
  ]);

  const thisGroup = allHirings.find(
    (obj: any) => obj.id === Number(params.groupId)
  );
  //@ts-ignore
  // const allTopics =
  //   site?.selectedRound?.assessment_details?.assessment_detail?.topics;

  const allOptions = [
    {
      text: "Preview",
      textColor: "text-slate-800",
      onClick: () => {},
    },
    {
      text: "Publish and preview",
      textColor: "text-slate-800",
      onClick: () => {},
    },
  ];

  const [numberOfQuestions, setNumberOfQuestions] = useState<number>(0);

  useEffect(() => {
    if (thisGroup && thisGroup.rounds && selectedRound) {
      const idx = thisGroup.rounds.findIndex((r) => r.id === selectedRound.id);
      setSelectedRoundNumber(idx !== -1 ? idx + 1 : -1);
    }
  }, [thisGroup, selectedRound]);

  // useEffect(() => {
  //   const fetchHiringGroups = async () => {
  //     setLoading((prev) => [true, prev[1]]);
  //     const hiringGroups = await getAllHiring();
  //     if (hiringGroups) {
  //       dispatch(setHiringGroups(hiringGroups.hiring_group));
  //     }
  //   };

  //   fetchHiringGroups();
  // }, [dispatch]);

  const [integratedDetails, setIntegratedDetails] = useState<Topic[]>([]);

  useEffect(() => {
    setIntegratedDetails(allSkills);
  }, [allSkills]);

  useEffect(() => {
    if (!groupId) return;

    let intervalId: NodeJS.Timeout | null = null;
    let timeoutId: NodeJS.Timeout | null = null;

    function fetchSkillsWithRetry(
      groupId: string,
      onSuccess: (skills: Topic[]) => void,
      onError: (error: any) => void,
      onFinally: () => void
    ): void {
      let attempts = 0;
      const maxAttempts = 20;
      const retryInterval = 3000;

      const doFetch = async (): Promise<void> => {
        attempts += 1;
        try {
          const response = await getSkills(groupId);

          if (
            response &&
            Array.isArray(response.skills) &&
            response.skills.length > 0
          ) {
            // Normalize skills to objects with at least a `name` property
            const normalized: any[] = response.skills.map((s: any) =>
              typeof s === "string" ? { name: s } : s
            );

            const missingName = normalized.some((s: any) => !s.name);

            if (!missingName || attempts >= maxAttempts) {
              const newSkills = normalized.map((item: any) => ({
                ...item,
                // ensure name exists (keeps existing if present)
                name: item.name ?? "",
                // added fields as requested
                difficulty_level: 1,
                question_count: 1,
                id: Math.floor(100000 + Math.random() * 900000),
              }));

              onSuccess(newSkills);

              if (intervalId) clearInterval(intervalId);
              if (timeoutId) clearTimeout(timeoutId);
            }
          }
        } catch (err) {
          console.error("Failed to fetch topics:", err);
          onError(err);
        } finally {
          onFinally();
        }
      };

      doFetch();

      intervalId = setInterval(doFetch, retryInterval);

      timeoutId = setTimeout(() => {
        if (intervalId) clearInterval(intervalId);
      }, maxAttempts * retryInterval);
    }

    setLoading((prev) => [true, prev[1]]);

    fetchSkillsWithRetry(
      groupId,
      (skills: Topic[]) => {
        setAllSkills(skills);
        setLoading((prev) => [false, prev[1]]);
      },
      (err: any) => {
        console.error("polling error:", err);
        setLoading((prev) => [false, prev[1]]);
      },
      () => {
        // Optional: additional cleanup logic
      }
    );

    return () => {
      if (intervalId) clearInterval(intervalId);
      if (timeoutId) clearTimeout(timeoutId);
      setLoading((prev) => [false, prev[1]]);
    };
  }, [groupId]);

  const fetchCurrentGroup = async () => {
    let id: any = params.groupId;
    try {
      const data = await getSingleHiring(id);
      if (data && data.hiring_group) {
        let dispatchableData = {
          ...data.hiring_group,
          rounds: data.hiring_group?.round_details?.rounds || [],
        };
        if (thisGroup) {
          dispatchableData = {
            ...dispatchableData,
            role_id: thisGroup.role_id,
          };
          dispatch(updateHiring(dispatchableData));
        } else {
          dispatch(addHiring(dispatchableData));
        }
      } else {
        console.log("Not Found");
      }
    } catch (error) {
      console.error("Error fetching hiring groups:", error);
    }
  };

  useEffect(() => {
    const checkTechnicalRole = async () => {
      try {
        let id: any = params.groupId;
        const data = await getSingleHiring(id);

        if (
          data?.hiring_group?.is_technical_role ||
          data?.hiring_group?.is_technical_role == ""
        ) {
          setIsTechnicalRole(true);
        }
      } catch (error) {
        console.error("Error fetching hiring groups:", error);
      }
    };
    checkTechnicalRole();
  }, [params.groupId]);

  function transformQuestions(
    inputQuestions: InputQuestion[]
  ): { custom_questions: any[] } | null {
    if (isCheckedCustom)
      return {
        custom_questions: inputQuestions.map((question) => ({
          topic_name: "custom question",
          type: question.multipleChoice ? "Multiple Correct" : "Single Correct",
          question: JSON.stringify([
            {
              type: "text",
              value: question.question,
            },
          ]),
          options: JSON.stringify(
            question.options.map((option) => ({
              type: "text",
              value: option,
            }))
          ),
          answer: question.selectedOptions.map((index) => index + 1),
          candidate_answer: [],
          difficulty: 2,
        })),
      };
    else
      return {
        custom_questions: [],
      };
  }
  const goNext = async () => {
    setLoading((prev) => [prev[0], true]);
    if (isCheckedCustom) {
      let flag = false;
      questions.forEach((question, qid) => {
        if (question.question.length == 0) {
          toast({
            description: `custom question ${qid + 1} cant be empty`,
            variant: "destructive",
          });
          flag = true;
          return;
        }
        question.options.forEach((option, oid) => {
          if (option.length == 0) {
            toast({
              description: `option ${oid + 1} custom question ${
                qid + 1
              } cant be empty`,
              variant: "destructive",
            });
            flag = true;
            return;
          }
        });
        if (question.selectedOptions.length == 0) {
          toast({
            description: `choose atleast one option for question ${qid + 1}`,
            variant: "destructive",
          });
          flag = true;
        }
      });
      if (flag) {
        setLoading((prev) => [prev[0], false]);
        return;
      }
    }
    let response = null;
    // if (isCheckedCustom && !validationState.isEligible) {
    //   toast({
    //     description: validationState.message,
    //     variant: "destructive",
    //   });
    //   setLoading((prev) => [prev[0], false]);

    //   return;
    // }
    if (codingDetailsExists) {
      if (
        codingData?.no_of_questions == undefined ||
        codingData?.no_of_questions < 1 ||
        codingData?.topic == undefined ||
        codingData?.topic?.length < 1
      ) {
        toast({
          description: `Select Coding ${
            codingData?.no_of_questions < 1 ? "Questions" : "Topics"
          } `,
          variant: "destructive",
        });
        setLoading((prev) => [prev[0], false]);
        return;
      }
    }

    if (assessmentData.length > 0 || codingData?.no_of_questions > 0) {
      try {
        const now = new Date();
        const deadline = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
        const formattedDeadline = deadline.toISOString().slice(0, 19);

        const updatedTopics = assessmentData.map((item) => ({
          name: item.name,
          difficulty_level: item.difficulty_level,
          question_count: item.question_count,
        }));

        let updatedCodingDetail: any = {
          no_of_questions:
            codingData.no_of_questions !== undefined
              ? codingData.no_of_questions
              : 0,
          difficulty:
            codingData.difficulty !== undefined ? codingData.difficulty : 0,
          topic: codingData.topic
            ? codingData.topic.map((t: any) => ({
                id: t.id,
                name: t.topic_name,
              }))
            : [],
        };

        if (updatedCodingDetail.topic.length == 0) {
          updatedCodingDetail = {};
        }

        const assessmentDataInside = {
          hiring_group_id: Number(params.groupId),
          assessment_detail: {
            topics: updatedTopics.filter((item) => {
              if (
                item.name &&
                (item.difficulty_level || item.difficulty_level != undefined) &&
                (item.question_count || item.question_count !== undefined)
              ) {
                return item;
              }
            }),
          },
          coding_detail: updatedCodingDetail,
          assessment_settings: {
            photos_per_minute: 1,
            no_of_warnings: 2,
            tab_proctoring: settingDetection[3],
            multiple_people_detection: settingDetection[4],
            full_screen_mode: settingData[0],
            multiple_monitors_detection: settingDetection[0],
            ai_plagiarism_detection: settingDetection[1],
            copy_paste_tracking: settingDetection[2],
            full_screen_action: cheatingAction,
            LOKKING_AWAY: settingDetection[5],
            DESKTOP_ENV: settingDetection[6],
            // screen_share : settingDetection[5]
          },
          deadline: formattedDeadline,
        };
        console.log("transdata", transformQuestions(questions));
        console.log("assessments data:", assessmentData);

        const response = await createManualAssessment({
          // id: 56,
          hiring_group_id: assessmentDataInside.hiring_group_id,
          assessment_detail: assessmentDataInside.assessment_detail,
          coding_detail: codingDetailsExists
            ? assessmentDataInside.coding_detail
            : {},
          assessment_settings: assessmentDataInside.assessment_settings,
          deadline: assessmentDataInside.deadline,
          ...transformQuestions(questions),
        });

        const updatedRound: Round = {
          id: selectedRound?.id,
          round_type: "Assessment",
          assessment: response.round.assessment_details,
        };
        dispatch(
          updateRound({ hiringId: thisGroup?.hr_id, round: updatedRound })
        );
        // console.log(updateRound);
        dispatch(updateSelectedRound(response.round));
        dispatch(
          updateRound({ hiringId: thisGroup?.hr_id, round: response?.round })
        );
        toast({
          description: "Assessment created successfully!",
          variant: "success",
        });

        await fetchCurrentGroup();
        //on refresh selectedRound (coming from useSelector) will be null
        // if (thisGroup && selectedRound) {
        //   router.push(`/dashboard/${thisGroup.id}/`);
        // }
        if (thisGroup && response.round.round_no) {
          router.push(`/dashboard/${thisGroup.id}/`);
        }

        // console.log("questions",transformQuestions(questions))
        // console.log("state", validationState)
        // setLoading((prev) => [false, prev[1]]);
      } catch (error) {
        console.error("Error creating assessment:", error);
        toast({
          description: "Failed to create assessment.",
          variant: "destructive",
        });
      } finally {
        setLoading((prev) => [false, prev[1]]);
      }

      // setLoading((prev) => [prev[0], false]);
      // router.push(`/dashboard/${thisGroup?.id}`);
    } else {
      toast({
        description: "add atleast one section",
        variant: "destructive",
      });
      setLoading((prev) => [prev[0], false]);

      return;
    }
  };

  const handleAssessmentUpdate = (updatedData: Topic[]) => {
    // console.log("Updated Assessment Data:", updatedData);

    setAssessmentData(updatedData);
  };
  const handleCodingUpdate = {
    handleCodingTopics: (updatedData: any) => {
      setCodingData((prev: any) => ({ ...prev, topic: updatedData }));
    },
    handleCodingQuestions: (updatedData: any) => {
      setCodingData((prev: any) => ({ ...prev, no_of_questions: updatedData }));
    },
    handleCodingDifficulty: (updatedData: any) => {
      setCodingData((prev: any) => ({ ...prev, difficulty: updatedData }));
    },
    handleCodingDetailsExists: (exists: boolean) => {
      setCodingDetailsExists(exists);
    },
  };

  // useEffect(() => {
  //   setCodingData(codingDetails);
  // }, [codingDetails]);

  const updateLoading = (arg: boolean) => setLoading((prev) => [arg, prev[1]]);

  const handleToggleChange = (arr: any) => {
    setsettingData(arr);
  };

  const handleToggleDetectionChange = (arr: any) => {
    setSettingDetection(arr);
  };

  // if (loading[0]) return <RippleLoader />;

  return (
    <Tabs defaultValue="questions" className="w-full m-0 p-0 absolute">
      {loading[0] && <RippleLoader />} {/* Set defaultValue to "settings" */}
      <header className=" flex gap-2 flex-col shadow-none md:shadow-sm md:border pt-4 px-4 md:px-8 m-0 bg-gray-50 md:bg-white">
        <Link
          href={`/dashboard/${thisGroup?.id}`}
          className="md:hidden inline-flex items-center justify-center w-[34px] h-[34px] bg-white border border-[#ECEDEF] rounded-lg p-[5px] shadow-[2px_2px_0px_0px_rgba(0,0,0,0.08)] mb-4"
        >
          <ChevronLeft className="w-7 h-7 text-black" />
        </Link>
        <Breadcrumb className="hidden md:block">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href={`/dashboard/${thisGroup?.id}`}>
                {thisGroup?.group_name}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            {/* Round Number */}
            {selectedRoundNumber === -1 ? null : (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink href={`/dashboard/${thisGroup?.id}`}>
                    Round {selectedRoundNumber} : Assignment
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </>
            )}
            <BreadcrumbItem>
              <BreadcrumbPage>Create Assessment</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="flex items-center justify-between">
          <div className="w-full md:w-auto">
            <div className=" flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <p className=" font-bold text-[20px]">
                  {thisGroup?.group_name}
                </p>
                <PencilSquareIcon className=" size-5 text-gray-400" />
              </div>
              <div className="relative inline-block md:hidden group isolate">
                <Button
                  variant="cubic"
                  onClick={goNext}
                  className="relative peer active:bg-[#F8F8F8]  overflow-visible active:top-[0.18rem]  active:left-[0.18rem]  border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white w-auto border text-slate-800  max-w-52"
                >
                  <span className="absolute inset-0 overflow-hidden">
                    <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                  </span>
                  {loading[1] ? (
                    <div className="h-[17.5px] w-[46.16px] flex justify-center items-center">
                      <CustomSpinner />
                    </div>
                  ) : (
                    <p>Continue</p>
                  )}
                </Button>
                <button
                  className="absolute peer-active:bg-white inset-0 h-9 w-full !bg-black border border-slate-800 -z-10 rounded-lg shadow-lg top-[0.25rem] left-[0.25rem] group-hover:top-[0.313rem] group-hover:left-[0.313rem]"
                  id="shadow-button"
                ></button>
              </div>
            </div>

            <div className="flex md:hidden w-full flex-col md:flex-row gap-1 md:gap-4 py-4">
              <div className="flex items-center gap-4">
                <p>Assessment duration :</p>
                <p className="text-gray-500">
                  {numberOfQuestions * 2 +
                    Number(codingData.no_of_questions) * 3}{" "}
                  mins
                </p>
              </div>
              <Separator orientation="vertical" className=" text-gray-500" />
              <div className="flex items-center gap-4">
                <p>Questions :</p>
                <p className="text-gray-500">
                  {Number(numberOfQuestions) +
                    Number(codingData.no_of_questions)}{" "}
                  questions
                </p>
              </div>
            </div>

            <div>
              <TabsList className="grid w-full bg-white md:bg-transparent my-4 md:my-0 grid-cols-2 px-3 md:px-0 pt-2 md:pt-0 pb-[3.2rem] md:pb-0 items-center gap-2 md:gap-2">
                <TabsTrigger
                  value="questions"
                  // className="data-[state=active]:border-b-4 rounded-none border-blue-600"
                  className="data-[state=active]:bg-blue-500 data-[state=active]:text-white rounded-md md:data-[state=active]:bg-inherit md:data-[state=active]:text-[#737780] md:data-[state=active]:border-b-4 md:data-[state=active]:border-blue-600 md:border-blue-600 md:rounded-none py-3 md:py-2"
                >
                  Questions
                </TabsTrigger>
                <TabsTrigger
                  value="settings"
                  // className="data-[state=active]:border-b-4 rounded-none border-blue-600"
                  className="data-[state=active]:bg-blue-500 data-[state=active]:text-white rounded-md md:data-[state=active]:bg-inherit md:data-[state=active]:text-[#737780] md:data-[state=active]:border-b-4 md:data-[state=active]:border-blue-600 md:border-blue-600 md:rounded-none py-3 md:py-2"
                >
                  Settings
                </TabsTrigger>
              </TabsList>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <div className="relative inline-block group isolate">
              <Button
                variant="cubic"
                onClick={goNext}
                className="relative peer active:bg-[#F8F8F8]  overflow-visible active:top-[0.18rem]  active:left-[0.18rem]  border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white w-auto border text-slate-800  max-w-52"
              >
                <span className="absolute inset-0 overflow-hidden">
                  <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                </span>
                {loading[1] ? (
                  <div className="h-[17.5px] w-[46.16px] flex justify-center items-center">
                    <CustomSpinner />
                  </div>
                ) : (
                  <p>Continue</p>
                )}
              </Button>
              <button
                className="absolute overflow-visible peer-active:bg-white inset-0 h-9 w-full !bg-black border border-slate-800 -z-10 rounded-lg shadow-lg top-[0.25rem] left-[0.25rem] group-hover:top-[0.313rem] group-hover:left-[0.313rem]"
                id="shadow-button"
              ></button>
            </div>
          </div>
        </div>
      </header>
      <TabsContent value="questions">
        <Questions
          isTechnical={IsTechnicalRole}
          codingDetails={codingData}
          codingRoundEnabled={codingRoundEnabled}
          setCodingRoundEnabled={setCodingRoundEnabled}
          allSkills={allSkills}
          role_id={thisGroup?.role_id}
          topics={integratedDetails}
          onUpdateAssessment={handleAssessmentUpdate}
          onUpdateCoding={handleCodingUpdate}
          setSkills={setAllSkills}
          onUpdateNumberOfQuestions={setNumberOfQuestions}
          isCheckedCustom={isCheckedCustom}
          setIsCheckedCustom={setIsCheckedCustom}
          questions={questions}
          setQuestions={setQuestions}
          validationState={validationState}
          setValidationState={setValidationState}
        />
      </TabsContent>
      <TabsContent value="settings">
        {/* Edit Interview is setting intitial values, and assesment is not */}
        <Settings
          value={settingData}
          settingDataFunction={handleToggleChange}
          defaultSelected={cheatingAction}
          onChange={setCheatingAction}
        />
        <CheatingDetection
          value={settingDetection}
          settingDataFunction={handleToggleDetectionChange}
        />
      </TabsContent>
    </Tabs>
  );
};

export default Page;
