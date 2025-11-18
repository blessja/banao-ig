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
import { getSingleHiring } from "@/services/hiring";
import {
  addHiring,
  updateHiring,
  updateRound,
} from "@/store/slices/hiringSlice";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MainState } from "@/store/store";
import { CheckedCirlceIcon, CustomSpinner, RippleLoader } from "@/svg";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useToast } from "@/components/ui/use-toast";
import InterviewConfiguratoins from "./components/interviewConfigurations";
import SettingsInterview from "../components/settingsInterview";
import CheatingAction from "../components/CheatingAction";
import { createInterview, getSkills } from "@/services/createAiInterview";
import { Round } from "@/lib/interfaces";
import { updateSelectedRound } from "@/store/slices/siteSlice";

interface InterviewDetail {
  topics: string[];
  difficulty: string;
  duration: number;
}

interface Skill {
  name?: string;
  difficulty_level: number;
  question_count: number;
  total_no_of_questions?: number;
}

interface SkillsResponse {
  skills?: Skill[];
}

interface FormattedSkill {
  sectionKey: number;
  topic_name: string;
  difficulty_level: number;
  number_of_questions: number;
  total_no_of_questions?: number;
}


const Page: React.FC = () => {
  const router = useRouter();
  const params = useParams();
  const dispatch = useDispatch();
  const { toast } = useToast();
  const allHirings = useSelector((state: MainState) => state.hiringSlice);
  const [skillLoading , setSkillLoading] = useState(false) ;

  const [IsTechnicalRole, setIsTechnicalRole] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [settingData, setSettingData] = useState([true, true, true, true, true, true]);
  const [thisGroup, setThisGroup] = useState<any>(null);
  const [selectedRoundNumber, setSelectedRoundNumber] = useState<number>(-1);
  const { selectedRound } = useSelector((state: MainState) => state.siteSlice);
  const [cheatingAction, setCheatingAction] = useState<string>("warning");

  const [codingRound, setCodingRound] = useState({
    enabled: false,
    questions: '1',
    topics: [] as string[],
    difficulty: 1,
  });

  // Custom questions and structure
  const [customqstnEnabled, setcustomqstnEnabled] = useState<boolean>(false);
  const [customQuestions, setCustomQuestions] = useState<
    { question: string; answer: string; error: string }[]
  >([]);
  const [interviewStructure, setInterviewStructure] = useState<any[]>([]);

  const [interviewDetail, setInterviewDetail] = useState<InterviewDetail>({
    topics: [],
    difficulty: "",
    duration: 0,
  });
  const { groupId } = params as { groupId: string };

  const fetchCurrentGroup = async () => {
    setLoading(true);
    let id: any = groupId;
    try {
      const data = await getSingleHiring(id);

      if (data?.hiring_group?.is_technical_role || data?.hiring_group?.is_technical_role == "") setIsTechnicalRole(true);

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
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentGroup();
  }, [groupId]);

  useEffect(() => {
    const group = sessionStorage.getItem("thisGroup");
    if (group) {
      setThisGroup(JSON.parse(group));
    }
  }, []);

  useEffect(() => {
    if (thisGroup && thisGroup.rounds && selectedRound) {
      const idx = thisGroup.rounds.findIndex((r: Round) => r.id === selectedRound.id);
      setSelectedRoundNumber(idx !== -1 ? idx + 1 : -1);
    }
  }, [thisGroup, selectedRound]);

  const handleToggleChange = (arr: boolean[]) => setSettingData(arr);

  const goNext = async () => {
    setLoading(true);

    try {
      const topics = interviewStructure.map((section) => ({
        name: section.topic_name,
        difficulty_level: section.difficulty_level,
        question_count: section.number_of_questions,
      }));

      let sendData = {
        hiring_group_id: groupId,
        interview_detail: topics.filter((item) => {
          if (item.name && (item.difficulty_level || item.difficulty_level != undefined) && (item.question_count || item.question_count !== undefined)) {
            return item
          }
        }),

        coding_detail: {
          no_of_questions: codingRound.questions,
          topic: codingRound.topics,
          difficulty: codingRound.difficulty,
        },
        interview_settings: {
          photos_per_minute: 2,
          no_of_warnings: 3,
          tab_proctoring: settingData[0],
          multiple_people_detection: settingData[1],
          face_not_detected: settingData[2],
          multiple_monitors_detection: settingData[3],
          ai_plagiarism_detection: settingData[4],
          copy_paste_tracking: settingData[5],
          full_screen_action: cheatingAction,
        },
        custome_question: customQuestions,
      };

      if (codingRound.enabled) {
        let topics: any = [...codingRound.topics];
        topics = topics.map((topic: any) => {
          return { id: topic.value, topic_name: topic.label };
        });
        sendData.coding_detail = {
          topic: codingRound.topics.length > 0 ? topics : [],
          difficulty: codingRound.difficulty,
          no_of_questions: codingRound.questions,
        };
      }

      const data = await createInterview(sendData);

      if (data) {
        const updatedRound: Round = {
          id: data.round.id,
          round_type: data.round.round_type,
          round_no: data.round.round_no,
          interview_id: data.round.interview_id,
          group_id: data.round.group_id,
        };

        dispatch(updateRound({ hiringId: thisGroup?.hr_id, round: updatedRound }));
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

        if (thisGroup && selectedRound) {
          router.push(`/dashboard/${thisGroup.id}/`);
        }
      }
    } catch (error) {
      console.error("Error proceeding to the next step:", error);
    } finally {
      setLoading(false);
    }
  };

  let intervalId: NodeJS.Timeout | null = null;
  let timeoutId: NodeJS.Timeout | null = null;

  function fetchSkillsWithRetry(
    groupId: string,
    onSuccess: (skills: Skill[]) => void,
    onError: (error: any) => void,
    onFinally: () => void
  ): void {
    let attempts = 0;
    const maxAttempts = 20;
    const retryInterval = 3000;

    const doFetch = async (): Promise<void> => {
      attempts += 1;
      try {
        const resp = await getSkills(groupId);
        const skills: Skill[] = resp?.skills || [];
        const missingName = skills.some(s => !s.name);

        if (!missingName || attempts >= maxAttempts) {
          if (skills.length) {
            skills.unshift({
              name: "Resume Based Question",
              difficulty_level: 2,
              question_count: 3
            });
          }
          onSuccess(skills);
          
          clearInterval(intervalId!);
          clearTimeout(timeoutId!);
        }
      } catch (err) {
        onError(err);
      } finally {
        onFinally();
      }
    };

    doFetch();

    intervalId = setInterval(doFetch, retryInterval);

    timeoutId = setTimeout(() => {
      clearInterval(intervalId!);
    }, maxAttempts * retryInterval);
  }

  useEffect(() => {
    if (!groupId) return;
    
    setSkillLoading(true);
    
    fetchSkillsWithRetry(
      groupId,
      (skills: Skill[]) => {
        const formatted: FormattedSkill[] = skills.map((s, i) => ({
          sectionKey: i + 1,
          topic_name: s.name || "Unknown",
          difficulty_level: s.difficulty_level,
          number_of_questions: s.question_count,
          total_no_of_questions: s.total_no_of_questions,
        }));
        setInterviewStructure(formatted);
        setSkillLoading(false); 
      },
      (err: any) => {
        console.error("polling error:", err);
        setSkillLoading(false); 
      },
      () => {
      //  setSkillLoading(false)
      }
    );

    return () => {
      if (intervalId) clearInterval(intervalId);
      if (timeoutId) clearTimeout(timeoutId);
      setSkillLoading(false); 
    };
  }, [groupId]);

  return (
    <Tabs defaultValue="interviewConfigurations" className="w-full m-0 p-0 absolute">
      {(loading || skillLoading) && <RippleLoader />} 
      <header className=" flex gap-2 flex-col shadow-sm border pt-4 px-8 m-0">
        <Breadcrumb>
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
                    Round {selectedRoundNumber}: AI Interview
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
          <div className="">
            <div className=" flex items-center gap-4">
              <p className=" font-bold text-2xl">Create AI Interview</p>
            </div>
            <div>
              <TabsList className="grid w-full bg-transparent grid-cols-2">
                <TabsTrigger
                  value="interviewConfigurations"
                  className="data-[state=active]:border-b-4 data-[state=active]:font-bold rounded-none border-blue-600"
                >
                  AI Interview Configuration
                </TabsTrigger>
                <TabsTrigger
                  value="settings"
                  className="data-[state=active]:border-b-4 data-[state=active]:font-bold rounded-none border-blue-600"
                >
                  Settings
                </TabsTrigger>
              </TabsList>
            </div>
          </div>
          <div className=" flex items-center gap-4">

            <div className="relative w-full inline-block group">
              <Button
                variant="cubic"
                onClick={goNext}
                className="relative peer active:bg-[#F8F8F8]  overflow-visible active:top-[0.18rem]  active:left-[0.18rem]  border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-black w-auto border text-white max-w-52"
              >
                <span className="absolute inset-0 overflow-hidden">
                  <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
                </span>
                {loading ? (
                  <div className="h-[17.5px] w-[46.16px] flex justify-center items-center">
                    <CustomSpinner />
                  </div>
                ) : (
                  <p>Continue</p>
                )}
              </Button>
              <button
                className="absolute peer-active:bg-white inset-0 h-9 w-full bg-white border border-slate-800 -z-10 rounded-lg shadow-lg top-[0.25rem] left-[0.25rem] group-hover:top-[0.313rem] group-hover:left-[0.313rem]"
                id="shadow-button"
              ></button>
            </div>
          </div>
        </div>
      </header>
      <TabsContent value="interviewConfigurations">
        <InterviewConfiguratoins
          onDetailChange={setInterviewDetail}
          isTechnicalRole={IsTechnicalRole}
          codingRound={codingRound}
          setCodingRound={setCodingRound}
          customqstnEnabled={customqstnEnabled}
          setcustomqstnEnabled={setcustomqstnEnabled}
          customQuestions={customQuestions}
          setCustomQuestions={setCustomQuestions}
          interviewStructure={interviewStructure}
          setInterviewStructure={setInterviewStructure}
          groupId={groupId}
        />
      </TabsContent>
      <TabsContent value="settings">
        <SettingsInterview
          value={settingData}
          settingDataFunction={handleToggleChange}
        />
        <CheatingAction
          defaultSelected={cheatingAction}
          onChange={setCheatingAction}
        />
      </TabsContent>
    </Tabs>
  );
};

export default Page;
