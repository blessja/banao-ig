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

import { getAllHiring, getSingleHiring } from "@/services/hiring";
import {
  addHiring,
  setHiringGroups,
  updateHiring,
  updateRound,
} from "@/store/slices/hiringSlice";
import { MainState } from "@/store/store";
import { CheckedCirlceIcon, CustomSpinner, RippleLoader } from "@/svg";
import { ChevronDownIcon, PencilSquareIcon } from "@heroicons/react/24/outline";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateSelectedRound } from "@/store/slices/siteSlice";
import { useToast } from "@/components/ui/use-toast";
import { createInterview, getSkills } from "@/services/createAiInterview";
import Settings from "../components/settings";
import CheatingAction from "../components/CheatingAction";
import InterviewQuestions from "../components/createInterview/interviewQuestions";
import CheatingDetection from "../components/CheatingDetection";
import GptIntregration from "./components/GptIntregration";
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
  const [gptIntegration, setGptIntegration] = useState(false);
  const [codingData, setCodingData] = useState({
    no_of_questions: 0,
    topic: [],
    difficulty: 1,
  });

  // Custom questions and structure
  const [customqstnEnabled, setcustomqstnEnabled] = useState<boolean>(false);
  const [customQuestions, setCustomQuestions] = useState<
    { question: string; answer: string; error: string }[]
  >([]);

  const [settingData, setsettingData] = useState([true]);

  const [settingDetection, setSettingDetection] = useState([
    true,
    true,
    true,
    true,
    true,
    false,
  ]);


  const [voiceGender, setVoiceGender] = useState<string>("female");
  const { selectedRound } = useSelector((state: MainState) => state.siteSlice);

  useEffect(() => {}, [codingData]);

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

          if (response && response.skills.length > 0) {
            // If skills are strings, map to objects with default values
            let skills: any[] = response.skills;
            if (skills.length > 0 && typeof skills[0] === "string") {
              skills = (skills as string[]).map((name) => ({
                name,
                difficulty_level: 1,
                question_count: 1,
              }));
            }
            const missingName = skills.some((s: any) => !s.name);

            if (!missingName || attempts >= maxAttempts) {
              const newSkills = skills.map((item: any) => ({
                ...item,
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
        const resumeBasedQuestion: Topic = {
          id: Math.floor(100000 + Math.random() * 900000),
          name: "Resume Based Question",
          difficulty_level: 2,
          question_count: 3,
        };

        const newSkills = skills.map((item: any) => ({
          ...item,
          id: Math.floor(100000 + Math.random() * 900000),
        }));

        const updatedSkills = [resumeBasedQuestion, ...newSkills];

        setAllSkills(updatedSkills);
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

  const goNext = async () => {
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

    try {
      const now = new Date();
      const deadline = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
      const formattedDeadline = deadline.toISOString().slice(0, 19);

      const topics = assessmentData.map((item) => ({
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

      let sendData = {
        hiring_group_id: Number(params.groupId),

        interview_detail: topics.filter((item) => {
          if (
            item.name &&
            (item.difficulty_level || item.difficulty_level != undefined) &&
            (item.question_count || item.question_count !== undefined)
          ) {
            return item;
          }
        }),
        coding_detail: updatedCodingDetail,

        interview_settings: {
          photos_per_minute: 2,
          no_of_warnings: 3,
          tab_proctoring: settingDetection[3],
          multiple_people_detection: settingDetection[4],
          full_screen_mode: settingData[0],
          multiple_monitors_detection: settingDetection[0],
          ai_plagiarism_detection: settingDetection[1],
          copy_paste_tracking: settingDetection[2],
          // screen_share : settingDetection[5],

          full_screen_action: cheatingAction,
          chatgpt_intregration: gptIntegration,
          LOOKING_AWAY: settingDetection[5],
          // DESKTOP_ENV : settingDetection[7],
          // kyc_verification : settingDetection[8]
          kyc_verification: settingDetection[6],
          lip_sync: settingDetection[7],
            voice_gender: voiceGender
        },
        custome_question: customQuestions.filter(
          (q) => q.question.trim() !== "" || q.answer.trim() !== ""
        ),
      };

      const data = await createInterview(sendData);

      if (data) {
        const updatedRound: Round = {
          id: data.round.id,
          round_type: data.round.round_type,
          round_no: data.round.round_no,
          interview_id: data.round.interview_id,
          group_id: data.round.group_id,
        };

        dispatch(
          updateRound({ hiringId: thisGroup?.hr_id, round: updatedRound })
        );
        dispatch(updateSelectedRound(updatedRound));

        toast({
          description: (
            <div className="flex gap-2 items-center">
              <CheckedCirlceIcon />
              <p>Interview Created Successfully</p>
            </div>
          ),
          variant: "success",
        });

        await fetchCurrentGroup();

        //on refresh selectedRound (coming from useSelector) will be null
        // if (thisGroup && selectedRound) {
        //   router.push(`/dashboard/${thisGroup.id}/`);
        // }
        if (thisGroup && data.round.round_no) {
          router.push(`/dashboard/${thisGroup.id}/`);
        }
      }
    } catch (error) {
      console.error("Error proceeding to the next step:", error);
      toast({
        description: "Failed to create interview.",
        variant: "destructive",
      });
    } finally {
      setLoading((prev) => [false, prev[1]]);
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

  const updateLoading = (arg: boolean) => setLoading((prev) => [arg, prev[1]]);

  const handleToggleChange = (arr: any) => {
    setsettingData(arr);
  };

  const handleToggleDetectionChange = (arr: any) => {
    setSettingDetection(arr);
  };

  useEffect(() => {
    // console.log("-------codingData-------", codingData);
  }, [codingData]);

  // if (loading[0]) return <RippleLoader />;

  return (
    <Tabs defaultValue="questions" className="w-full m-0 p-0 absolute">
      {loading[0] && <RippleLoader />} {/* Set defaultValue to "settings" */}
      <header className="flex gap-2 flex-col shadow-none md:shadow-sm md:border pt-4 px-4 md:px-8 m-0 bg-gray-50 md:bg-white">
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
                    Round {selectedRoundNumber} : AI Interview
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </>
            )}
            <BreadcrumbItem>
              <BreadcrumbPage>Create AI Interview</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className=" flex items-center justify-between">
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
                    Number(codingData.no_of_questions) * 3 +
                    customQuestions.filter(
                      (q) => q.question.trim() !== "" || q.answer.trim() !== ""
                    ).length *
                      2}{" "}
                  mins
                </p>
              </div>
              <Separator orientation="vertical" className=" text-gray-500" />
              <div className="flex items-center gap-4">
                <p>Questions :</p>
                <p className="text-gray-500">
                  {Number(numberOfQuestions) +
                    Number(codingData.no_of_questions) +
                    customQuestions.filter(
                      (q) => q.question.trim() !== "" || q.answer.trim() !== ""
                    ).length}{" "}
                  questions
                </p>
              </div>
            </div>

            <div>
              <TabsList className="grid w-full bg-transparent grid-cols-2">
                <TabsTrigger
                  value="questions"
                  className="data-[state=active]:bg-blue-500 data-[state=active]:text-white rounded-md md:data-[state=active]:bg-inherit md:data-[state=active]:text-[#737780] md:data-[state=active]:border-b-4 md:data-[state=active]:border-blue-600 md:border-blue-600 md:rounded-none py-3 md:py-2"
                >
                  AI Interview Configuration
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
          <div className=" hidden md:flex items-center gap-4">
            <div className="relative w-full inline-block group isolate">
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
                className="absolute peer-active:bg-white inset-0 h-9 w-full bg-black border border-slate-800 -z-10 rounded-lg shadow-lg top-[0.25rem] left-[0.25rem] group-hover:top-[0.313rem] group-hover:left-[0.313rem]"
                id="shadow-button"
              ></button>
            </div>
          </div>
        </div>
      </header>
      <TabsContent value="questions">
        <InterviewQuestions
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
          customqstnEnabled={customqstnEnabled}
          setcustomqstnEnabled={setcustomqstnEnabled}
          customQuestions={customQuestions}
          setCustomQuestions={setCustomQuestions}
          onUpdateNumberOfQuestions={setNumberOfQuestions}
          voiceGender={voiceGender}
          setVoiceGender={setVoiceGender}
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
        <GptIntregration
          gptIntegration={gptIntegration}
          setGptIntegration={setGptIntegration}
        />
      </TabsContent>
    </Tabs>
  );
};

export default Page;
