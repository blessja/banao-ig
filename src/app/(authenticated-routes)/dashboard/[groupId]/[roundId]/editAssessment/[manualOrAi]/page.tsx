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
import { updateManualAssessment } from "@/services/assessment";
import { getAllHiring, getSingleHiring } from "@/services/hiring";
import { setHiringGroups, updateRound } from "@/store/slices/hiringSlice";
import { MainState } from "@/store/store";
import { CustomSpinner, RippleLoader } from "@/svg";
import { ChevronDownIcon, PencilSquareIcon } from "@heroicons/react/24/outline";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Settings from "../../components/settings";
import { updateSelectedRound } from "@/store/slices/siteSlice";
import { useToast } from "@/components/ui/use-toast";
import CheatingDetection from "./components/CheatingDetection";
import Questions from "../../components/editAssignment/questions";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface Topic {
  id: number;
  name: string;
  difficulty_level: number;
  question_count: number;
  total_no_of_questions?: number;
  custom_name?: string;
  sectionKey?: number;
}
interface InputQuestion {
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
interface Question {
  id: number;
  question: string;
  options: string[];
  multipleChoice: boolean;
  selectedOptions: number[];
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
  const allHirings = useSelector((state: MainState) => state.hiringSlice);
  const [allSkills, setAllSkills] = useState<Topic[]>([]);
  // const [codingDetails, setCodingDetails] = useState<any>([]);
  const [codingDetailsExists, setCodingDetailsExists] = useState(true);
  const { selectedRound } = useSelector((state: MainState) => state.siteSlice);
  const [loading, setLoading] = useState([false, false]);
  const [cheatingAction, setCheatingAction] = useState<string>("warning");
  const [selectedRoundNumber, setSelectedRoundNumber] = useState<number>(-1);
  const [integratedDetails, setIntegratedDetails] = useState<Topic[]>([]);
  const [assessmentData, setAssessmentData] = useState<Topic[]>([]);
  const [IsTechnicalRole, setIsTechnicalRole] = useState(false);
  const [isCheckedCustom, setIsCheckedCustom] = useState<boolean>(false);

  const [questions, setQuestions] = useState<Question[]>([
    {
      id: 0,
      question: "",
      options: ["", "", "", ""],
      multipleChoice: false,
      selectedOptions: [],
    },
  ]);
  const [validationState, setValidationState] = useState<ValidationState>({
    isEligible: true,
    message: "",
  });
  const [codingData, setCodingData] = useState({
    no_of_questions: 0,
    topic: [],
    difficulty: 1,
  });

  useEffect(() => {}, [codingData]);
  const roundId = params.roundId;

  const [settingData, setsettingData] = useState([true]);

  const [settingDetection, setSettingDetection] = useState([
    true,
    true,
    true,
    true,
    true,
    true,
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

  const [numberOfQuestions, setNumberOfQuestions] = useState<number>(0);
  // console.log(
  //   numberOfQuestions,
  //   "numberOfQuestions",
  //   Number(codingData.no_of_questions) || 0
  // );

  useEffect(() => {
    if (thisGroup && thisGroup.rounds && selectedRound) {
      const idx = thisGroup.rounds.findIndex((r) => r.id === selectedRound.id);
      setSelectedRoundNumber(idx !== -1 ? idx + 1 : -1);
    }
  }, [thisGroup, selectedRound]);

  useEffect(() => {
    setIntegratedDetails(allSkills);
  }, [allSkills]);

  const transformCustomQuestionsToState = (
    customQuestions: any[]
  ): Question[] => {
    return customQuestions.map((cq, index) => {
      // Parse question text
      let questionText = "";
      try {
        const questionArray = JSON.parse(cq.question);
        questionText =
          questionArray.find((item: any) => item.type === "text")?.value || "";
      } catch (e) {
        questionText = cq.question || "";
      }

      // Parse options
      let options: string[] = [];
      try {
        const optionsArray = JSON.parse(cq.options);
        options = optionsArray.map((option: any) =>
          option.type === "text" ? option.value : option.toString()
        );
      } catch (e) {
        options = Array.isArray(cq.options) ? cq.options : [];
      }

      // Determine if it's multiple choice
      const isMultipleChoice = cq.type === "Multiple Correct";

      // Get selected options (correct answers)
      const selectedOptions = Array.isArray(cq.answer)
        ? cq.answer.map((ans: number) => ans - 1)
        : [];

      return {
        id: index + 1, // Generate sequential IDs
        question: questionText,
        options: options,
        multipleChoice: isMultipleChoice,
        selectedOptions: selectedOptions,
      };
    });
  };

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
  useEffect(() => {
    const fetchCurrentGroup = async () => {
      setLoading((prev) => [true, prev[1]]);
      let id: any = params.groupId;
      try {
        const data = await getSingleHiring(id);
        if (
          data?.hiring_group?.is_technical_role ||
          data?.hiring_group?.is_technical_role == ""
        )
          setIsTechnicalRole(true);

        if (data && data.hiring_group) {
          const allRounds = data.hiring_group.round_details?.rounds || [];
          const roundIdNum = Number(roundId);
          const matchedRounds = allRounds.filter(
            (round: any) => round.id === roundIdNum
          );
          const matchedRound = matchedRounds[0];

          if (matchedRound) {
            console.log("matched", matchedRound);

            // --- SETTINGS LOGIC START ---
            let settingsObj =
              matchedRound?.assessment_details?.assessment_settings;
            if (typeof settingsObj === "string") {
              try {
                settingsObj = JSON.parse(settingsObj);
              } catch (e) {
                console.error("Error parsing assessment_settings:", e);
                settingsObj = {};
              }
            }

            if (!settingsObj || typeof settingsObj !== "object") {
              settingsObj = {};
            }

            console.log("Parsed assessment settings object:", settingsObj);

            const tabProctoring =
              settingsObj.tab_proctoring !== undefined
                ? Boolean(settingsObj.tab_proctoring)
                : true;
            const multiplePeopleDetection =
              settingsObj.multiple_people_detection !== undefined
                ? Boolean(settingsObj.multiple_people_detection)
                : true;
            const fullScreenMode =
              settingsObj.full_screen_mode !== undefined
                ? Boolean(settingsObj.full_screen_mode)
                : true;
            const multipleMonitorsDetection =
              settingsObj.multiple_monitors_detection !== undefined
                ? Boolean(settingsObj.multiple_monitors_detection)
                : true;
            const aiPlagiarismDetection =
              settingsObj.ai_plagiarism_detection !== undefined
                ? Boolean(settingsObj.ai_plagiarism_detection)
                : true;
            const copyPasteTracking =
              settingsObj.copy_paste_tracking !== undefined
                ? Boolean(settingsObj.copy_paste_tracking)
                : true;
            const fullScreenAction =
              settingsObj.full_screen_action || "warning";
            // const screenShare = settingsObj.screen_share !== undefined ? Boolean(settingsObj.screen_share) : false;
            const LOKKING_AWAY =
              settingsObj.LOKKING_AWAY !== undefined
                ? Boolean(settingsObj.LOKKING_AWAY)
                : false;

            const DESKTOP_ENV =
              settingsObj.DESKTOP_ENV !== undefined
                ? Boolean(settingsObj.DESKTOP_ENV)
                : false;
            const settingsArr = [fullScreenMode];
            const settingsDetectionArr = [
              multipleMonitorsDetection,
              aiPlagiarismDetection,
              copyPasteTracking,
              tabProctoring,
              multiplePeopleDetection,
              LOKKING_AWAY,
              DESKTOP_ENV,
            ];

            console.log("Assessment settings array:", settingsArr);
            console.log("Assessment detection array:", settingsDetectionArr);
            console.log("Assessment full screen action:", fullScreenAction);

            setCheatingAction(fullScreenAction);
            setsettingData(settingsArr);
            setSettingDetection(settingsDetectionArr);

            // --- TOPICS LOGIC ---
            let topics: any[] = [];
            let detail = matchedRound.assessment_details?.assessment_detail;
            if (typeof detail === "string") {
              try {
                detail = JSON.parse(detail);
              } catch (e) {
                detail = {};
              }
            }
            topics = (detail?.topics || []).map((topic: any, idx: number) => ({
              ...topic,
              sectionKey:
                topic.sectionKey ?? `${Date.now()}_${idx}_${Math.random()}`,
            }));
            setAllSkills(topics);

            // --- CUSTOM QUESTIONS LOGIC ---
            const customQuestions =
              matchedRound.assessment_details?.custom_questions || [];

            if (customQuestions && customQuestions.length > 0) {
              const transformedQuestions =
                transformCustomQuestionsToState(customQuestions);

              setQuestions(transformedQuestions);
              setIsCheckedCustom(true);
            } else {
              setIsCheckedCustom(false);
            }

            // --- CODING DETAILS LOGIC ---
            let codingDetail =
              matchedRound.assessment_details?.coding_detail || {};
            if (typeof codingDetail === "string") {
              try {
                codingDetail = JSON.parse(codingDetail);
              } catch (e) {
                codingDetail = {};
              }
            }

            setCodingData(codingDetail);
          }
        }
        setLoading((prev) => [false, prev[1]]);
      } catch (error) {
        console.error("Error fetching hiring groups:", error);
      }
    };
    fetchCurrentGroup();
  }, [params.groupId, roundId, dispatch]);

  const goNext = async () => {
    let flag = false;
    if (isCheckedCustom) {
      questions.forEach((question, qid) => {
        if (question.question.length == 0) {
          toast({
            description: `custom question ${qid + 1} cant be empty`,
            variant: "destructive",
          });
          flag = true;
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
    } else {
      // set questions as empty array if custom questions are not checked
      setQuestions([]);
    }
    if (flag) {
      return;
    }
    setLoading((prev) => [prev[0], true]);
    let response = null;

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
            full_screen_mode: settingData[0],
            // settingDetection[0] = multipleMonitorsDetection
            // settingDetection[1] = aiPlagiarismDetection
            // settingDetection[2] = copyPasteTracking
            // settingDetection[3] = tabProctoring
            // settingDetection[4] = multiplePeopleDetection
            // settingDetection[5] = screenShare
            multiple_monitors_detection: settingDetection[0],
            ai_plagiarism_detection: settingDetection[1],
            copy_paste_tracking: settingDetection[2],
            tab_proctoring: settingDetection[3],
            multiple_people_detection: settingDetection[4],
            // screen_share: settingDetection[5],
            full_screen_action: cheatingAction,
            LOKKING_AWAY: settingDetection[5],
            DESKTOP_ENV: settingDetection[6],
          },
          deadline: formattedDeadline,
        };

        console.log("assessmentDataInside saving ...", questions);
        console.log(isCheckedCustom ? transformQuestions(questions) : {});

        const response = await updateManualAssessment(
          {
            // id: 56,
            hiring_group_id: assessmentDataInside.hiring_group_id,
            assessment_detail: assessmentDataInside.assessment_detail,
            coding_detail: codingDetailsExists
              ? assessmentDataInside.coding_detail
              : {},
            assessment_settings: assessmentDataInside.assessment_settings,
            deadline: assessmentDataInside.deadline,
            ...(isCheckedCustom
              ? transformQuestions(questions)
              : { custom_questions: [] }),
          },
          roundId
        );

        const updatedRound: Round = {
          id: selectedRound?.id,
          round_type: "Assessment",
          assessment: response.round.assessment_details,
        };
        dispatch(
          updateRound({ hiringId: thisGroup?.hr_id, round: updatedRound })
        );
        dispatch(updateSelectedRound(response.round));
        dispatch(
          updateRound({ hiringId: thisGroup?.hr_id, round: response?.round })
        );
        toast({
          description: "Assessment Edit successfully!",
          variant: "success",
        });
        // await fetchCurrentGroup();
        if (thisGroup && selectedRound) {
          router.push(`/dashboard/${thisGroup.id}/`);
        }
      } catch (error) {
        console.error("Error creating assessment:", error);
        toast({
          description: "Failed to edit assessment.",
          variant: "destructive",
        });
      } finally {
        setLoading((prev) => [false, prev[1]]);
      }

      setLoading((prev) => [prev[0], false]);
      router.push(`/dashboard/${thisGroup?.id}`);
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
      <header className=" flex gap-2 flex-col shadow-sm border pt-4 px-8 m-0 bg-gray-50 md:bg-white">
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
            {selectedRoundNumber !== -1 && (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink href={`/dashboard/${thisGroup?.id}`}>
                    Round {selectedRoundNumber}: Assignment
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </>
            )}
            {/* <BreadcrumbItem>
              <BreadcrumbPage>{params.role_id}</BreadcrumbPage>
            </BreadcrumbItem> */}

            <BreadcrumbItem>
              <BreadcrumbPage>Edit Assessment</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className=" flex items-center justify-between">
          <div className="w-full md:w-auto">
            <div className=" flex items-center justify-between gap-4">
              <div className=" flex items-center gap-2">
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
                    Number(codingData.no_of_questions ?? 0) * 3}{" "}
                  mins
                </p>
              </div>
              <Separator orientation="vertical" className=" text-gray-500" />
              <div className="flex items-center gap-4">
                <p>Questions :</p>
                <p className="text-gray-500">
                  {Number(numberOfQuestions) +
                    Number(codingData.no_of_questions ?? 0)}{" "}
                  questions
                </p>
              </div>
            </div>

            <div>
              <TabsList className="grid w-full bg-white md:bg-transparent my-4 md:my-0 grid-cols-2 px-3 md:px-0 pt-2 md:pt-0 pb-[3.2rem] md:pb-0 items-center gap-2 md:gap-2">
                <TabsTrigger
                  value="questions"
                  className="data-[state=active]:bg-blue-500 data-[state=active]:text-white rounded-md md:data-[state=active]:bg-inherit md:data-[state=active]:text-[#737780] md:data-[state=active]:border-b-4 md:data-[state=active]:border-blue-600 md:border-blue-600 md:rounded-none py-3 md:py-2"
                >
                  Questions
                </TabsTrigger>
                <TabsTrigger
                  value="settings"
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
