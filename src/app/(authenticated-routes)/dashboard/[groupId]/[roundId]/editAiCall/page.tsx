"use client"
import Button from '@/components/Button/Button'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { MainState } from '@/store/store'
import { CustomSpinner, RippleLoader } from '@/svg'
import { PencilSquareIcon } from '@heroicons/react/24/outline'
import { useParams, useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import LanguageSelectionForm from './components/LanguageSelectionForm'
import { useToast } from "@/components/ui/use-toast";
import { editAiCallScreening, getAiCallScreening } from '@/services/aiCallScreening'
import { addHiring, updateHiring, updateRound } from '@/store/slices/hiringSlice'
import { Round } from '@/lib/interfaces'
import { updateSelectedRound } from '@/store/slices/siteSlice'
import { getSingleHiring } from '@/services/hiring'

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
type Props = {}

function Page({ }: Props) {
  const [loading, setLoading] = useState(false)
  const [dataLoading, setDataLoading] = useState(true)
  const [selectedRoundNumber, setSelectedRoundNumber] = useState<number>(-1);
  const { selectedRound } = useSelector((state: MainState) => state.siteSlice);
  const router = useRouter()
  const allHirings = useSelector((state: MainState) => state.hiringSlice);
  const params = useParams();
  const groupId = params.groupId as string;
  const roundId = params.roundId as string;
  const { toast } = useToast();
  const dispatch = useDispatch();
  const thisGroup = allHirings.find(
    (obj: any) => obj.id === Number(params.groupId)
  );

  const [defaultLanguages, setDefaultLanguages] = useState<DefaultLanguages>({
    english: false,
    hindi: false
  });

  const [preferredLanguages, setPreferredLanguages] = useState<PreferredLanguage[]>([
    { id: 1, name: 'Kannada', checked: false },
    { id: 2, name: 'Marathi', checked: false },
    { id: 3, name: 'Malayalam', checked: false },
  ]);

  const [customQuestions, setCustomQuestions] = useState<CustomQuestion[]>([
    { id: 1, question: '', expectedAnswer: '' },
  ]);

  useEffect(() => {
    if (thisGroup && thisGroup.rounds && selectedRound) {
      const idx = thisGroup.rounds.findIndex(r => r.id === selectedRound.id);
      setSelectedRoundNumber(idx !== -1 ? idx + 1 : -1);
    }
  }, [thisGroup, selectedRound]);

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
        return dispatchableData; 
      } else {
        console.log("Not Found");
        toast({
          title: "Error",
          description: "Could not find the hiring group.",
          variant: "destructive",
        });
        return null;
      }
    } catch (error) {
      console.error("Error fetching hiring groups:", error);
      toast({
        title: "Error",
        description: "Could not refresh hiring data. Please check your connection.",
        variant: "destructive",
      });
      return null;
    }
  };

  const populateExistingData = (callScreeningData: any) => {
    const { languages, custom_questins } = callScreeningData;
    
    // Populate default languages
    const newDefaultLanguages = {
      english: languages.includes('English'),
      hindi: languages.includes('Hindi')
    };
    setDefaultLanguages(newDefaultLanguages);

    // Populate preferred languages
    const newPreferredLanguages = preferredLanguages.map(lang => ({
      ...lang,
      checked: languages.includes(lang.name)
    }));
    setPreferredLanguages(newPreferredLanguages);

    // Populate custom questions
    if (custom_questins && custom_questins.English && custom_questins.English.length > 0) {
      const newCustomQuestions = custom_questins.English.map((q: any, index: number) => ({
        id: index + 1,
        question: q.question,
        expectedAnswer: q.answer
      }));
      setCustomQuestions(newCustomQuestions);
    }
  };

  const handleContinue = async () => {
    for (let i = 0; i < customQuestions.length; i++) {
      const q = customQuestions[i];
      if (q.question.trim() === '' || q.expectedAnswer.trim() === '') {
        toast({
          title: "Error",
          description: `Please fill in all fields for question ${i + 1}.`,
          variant: "destructive",
        });
        return;
      }
    }

    setLoading(true);
    try {
      const selectedDefaultLanguages = Object.keys(defaultLanguages)
        .filter(lang => defaultLanguages[lang as keyof DefaultLanguages])
        .map(lang => lang.charAt(0).toUpperCase() + lang.slice(1));

      const selectedPreferredLanguages = preferredLanguages
        .filter(lang => lang.checked)
        .map(lang => lang.name);

      const allSelectedLanguages = [...selectedDefaultLanguages, ...selectedPreferredLanguages];

      const payload = {
        hiring_group_id: thisGroup?.id as number,
        languages: allSelectedLanguages,
        custom_questions: {
          English: customQuestions.map(q => ({
            question: q.question,
            answer: q.expectedAnswer
          }))
        }
      };

      const response = await editAiCallScreening(Number(roundId), payload);
      if (response && response.status === 'success') {
        toast({
          title: "Success",
          description: "AI Call Screening updated successfully.",
          variant: "success",
        });
        const updatedGroup = await fetchCurrentGroup();
        let newRound = null;
        if (updatedGroup && updatedGroup.rounds && updatedGroup.rounds.length > 0) {
          newRound = updatedGroup.rounds.filter((item : any) => item.id == roundId)[0]
        }

        if (newRound) {
          dispatch(updateSelectedRound(newRound));
        } else {
          dispatch(updateSelectedRound(null));
        }
        router.push(`/dashboard/${thisGroup?.id}`);
      } else {
        toast({
          title: "Update Failed",
          description: response?.message || "The server responded with an error.",
          variant: "destructive",
        });
      }
    } catch (error: any) {
      console.error("Error updating AI call screening:", error);
      toast({
        title: "Error",
        description: error?.response?.data?.message || "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    (async () => {
      try {
        setDataLoading(true);
        const res = await getAiCallScreening(Number(roundId));
        console.log("res", res);
        if (res && res.status === 'success' && res.call_screening_details) {
          populateExistingData(res.call_screening_details);
        }
      } catch (error) {
        console.error("Error fetching AI call screening data:", error);
        toast({
          title: "Error",
          description: "Could not fetch existing AI call screening data.",
          variant: "destructive",
        });
      } finally {
        setDataLoading(false);
      }
    })();
  }, []);

  return (
    <Tabs defaultValue="language" className="w-full m-0 p-0 absolute">
      {(loading || dataLoading) && <RippleLoader />}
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
            {selectedRoundNumber === -1 ? null : (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink href={`/dashboard/${thisGroup?.id}`}>
                    Round {selectedRoundNumber}{" "}: Ai Call Screening
                  </BreadcrumbLink>

                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </>
            )}
            <BreadcrumbItem>
              <BreadcrumbPage>Edit Ai Callscreening</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className=" flex items-center justify-between">
          <div className="">
            <div className=" flex items-center gap-4">
              <p className=" font-bold text-2xl">{thisGroup?.group_name}</p>
              <PencilSquareIcon className=" size-5 text-gray-400" />
            </div>
            <div>
              <TabsList className="grid w-full bg-transparent grid-cols-2">
                <TabsTrigger
                  value="language"
                  className="data-[state=active]:border-b-4 rounded-none border-blue-600"
                >
                  Ai Call Screening
                </TabsTrigger>

              </TabsList>
            </div>
          </div>
          <div className=" flex items-center gap-4">
            <div className="relative w-full inline-block group">
              <Button
                variant="cubic"
                onClick={handleContinue}
                className="relative peer active:bg-[#F8F8F8]  overflow-visible active:top-[0.18rem]  active:left-[0.18rem]  border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white w-auto border text-slate-800  max-w-52"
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
                className="absolute peer-active:bg-white inset-0 h-9 w-full bg-black border border-slate-800 -z-10 rounded-lg shadow-lg top-[0.25rem] left-[0.25rem] group-hover:top-[0.313rem] group-hover:left-[0.313rem]"
                id="shadow-button"
              ></button>
            </div>
          </div>
        </div>
      </header>
      <TabsContent value="language">
        <LanguageSelectionForm customQuestions={customQuestions}
          defaultLanguages={defaultLanguages}
          preferredLanguages={preferredLanguages}
          setCustomQuestions={setCustomQuestions}
          setDefaultLanguages={setDefaultLanguages}
          setPreferredLanguages={setPreferredLanguages}
        />
      </TabsContent>
    </Tabs>
  )
}

export default Page