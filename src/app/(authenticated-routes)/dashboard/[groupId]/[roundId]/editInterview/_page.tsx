"use client";
import Button from "@/components/Button/Button";
import Secondary_Dropdown from "@/components/Dropdown/SecondaryDropdown";
import SliderComponent from "@/components/Slider/SliderComponent";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { getToken } from "@/services/getToken";
import { CheckedCirlceIcon, CustomSpinner, RippleLoader } from "@/svg";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useParams, useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import Settings from "../components/settings";
import { useDispatch, useSelector } from "react-redux";
import { MainState } from "@/store/store";
import { getSingleHiring } from "@/services/hiring";
import { addHiring, updateHiring } from "@/store/slices/hiringSlice";
import Codinground from "../components/components/CodingRound";

const questionData = {
  title: "Interview duration",
  icon: "time",
  placeholder: "15 mins",
  options: [
    {
      id: 1,
      value: "20 mins",
      duration: 20,
    },
    {
      id: 2,
      value: "30 mins",
      duration: 30,
    },
  ],
};

interface PageInterface {
  settingDataFunction: (settingData: any) => void;
  index: number;
}

const Page = () => {
  const router = useParams();
  const routerr = useRouter();
  const pushRouter = useRouter();
  const [durationValue, setDurationValue] = useState<any>(20);
  const [difficulty, setDifficulty] = useState<[string, number]>(["simple", 0]);
  const [timer, settimer] = useState(0);
  // const [token, setToken] = useState(getToken());
  const [currentTab, setCurrentTab] = useState(1);
  const [settingData, setsettingData] = useState([
    false,
    false,
    false,
    false,
    false,
  ]);
  const [loading, setLoading] = useState(false);

  /// GET URL Parameters
  const { groupId, roundId } = router;

  const goToTab2 = () => {
    setCurrentTab(2);
  };

  const { toast } = useToast();
  const handleIconClick = () => {
    routerr.back(); // Navigates to the previous page
  };
  const allHirings = useSelector((state: MainState) => state.hiringSlice);
  let getGroupFromSession = sessionStorage.getItem("addedGrp");
  let getGroupFromSessionParse = getGroupFromSession
    ? JSON.parse(getGroupFromSession)
    : {};
  const thisGroup =
    allHirings.find((obj) => obj.id === Number(router.groupId)) ||
    getGroupFromSessionParse;

  const dispatch = useDispatch();
  const fetchCurrentGroup = async () => {
    let id: any = groupId;
    const data = await getSingleHiring(id);
    if (data && data.hiring_group) {
      let dispatchableData = {
        ...data.hiring_group,
        rounds: data.hiring_group?.round_details?.rounds || [],
      };
      console.log("add hiring groupid", dispatchableData, thisGroup);
      if (thisGroup) {
        dispatchableData = {
          ...dispatchableData,
          role_id: thisGroup.role_id,
        };
        dispatch(updateHiring(dispatchableData));
      } else {
        dispatch(addHiring(dispatchableData));
      }
      // setLoading(false);
    } else {
      // setLoading("Not Found");
    }
  };

  //// Sending DATA on Button Click
  const POST_Function = async () => {
    try {
      setLoading(true);
      let token = await getToken();
      ///Data to Send
      const sendData = {
        interview_detail: {
          topics: [],
          difficulty: difficulty[1],
          duration: durationValue,
        },
        interview_settings: {
          photos_per_minute: 2,
          no_of_warnings: 3,
          tab_proctoring: settingData[0],
          Multiple_people_detection: settingData[1],
          Multiple_monitors_detection: settingData[2],
          Al_plagiarism_detection: settingData[3],
          Copy_Paste_tracking: settingData[4],
        },

        // Used for Editing round. Using this the interview/assessment will be deleted and this interview will be inserted.
      };
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/interview/${roundId}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `${token}`, //temporary token
            "Content-Type": "application/json",
          },
          body: JSON.stringify(sendData),
        }
      );

      const resData = await response.json();

      if (!response.ok) {
        setLoading(false);
        throw new Error(`HTTP error! Status: ${response.status}`);
      } else if (resData.status === "error") {
        toast({
          description: resData.message,
          variant: "destructive",
        });
        setLoading(false);
      } else {
        toast({
          description: (
            <div className="flex gap-2 items-center">
              <CheckedCirlceIcon />
              <p>Interview Edited Successfully</p>
            </div>
          ),
          variant: "success",
        });

        fetchCurrentGroup();
        setLoading(false);

        pushRouter.push("/dashboard/" + groupId);
        return resData;
      }
    } catch (error) {
      setLoading(false);
      console.error("Error fetching hiring groups:", error);
      return null;
    }
  };

  /// Setting Difficulty Level
  const DifficultyLevelSetFunction = (getDifficulty: number): any => {
    switch (getDifficulty) {
      case 0:
        setDifficulty((prev) => ["simple", 0]);
        console.log("simple");
        break;
      case 50:
        setDifficulty((prev) => ["medium", 50]);
        console.log("medium");
        break;
      case 100:
        setDifficulty((prev) => ["hard", 100]);
        console.log("hard");
        break;
      default:
        setDifficulty((prev) => ["simple", 0]);
        console.log("simple, 0");
        break;
    }
  };

  const dropdownValues = [
    { value: "20", label: "20 mins" },
    { value: "30", label: "30 mins" },
    { value: "60", label: "60 mins" },
  ];

  //  Setting Timer  Value
  const TimerDropdownFunction = (duration: string): any => {
    console.log("duration", duration);
    setDurationValue(parseInt(duration));
  };

  const handleToggleChange = (arr: any) => {
    console.log("arrwerfwfvews", arr);
    setsettingData((prev) => arr);
  };

  useEffect(() => {
    const currentRound = thisGroup?.rounds?.find(
      (round: any) => round.id === Number(roundId)
    )?.interview_details;
    console.log("allHirings", allHirings);
    console.log("thisGroup", thisGroup);
    if (currentRound) {
      // here is a spelling mistake from backend (dificulty)
      if (currentRound.interview_detail?.dificulty === "medium")
        DifficultyLevelSetFunction(50);
      else if (currentRound.interview_detail?.dificulty === "hard")
        DifficultyLevelSetFunction(100);
      else DifficultyLevelSetFunction(0);

      // setDurationValue(currentRound.interview_detail.duration.toString());
      setsettingData((prev) => [
        currentRound.interview_settings.tab_proctoring,
        currentRound.interview_settings.Multiple_people_detection,
        currentRound.interview_settings.Multiple_monitors_detection,
        currentRound.interview_settings.Al_plagiarism_detection,
        currentRound.interview_settings.Copy_Paste_tracking,
      ]);
    }
  }, []);

  return (
    <>
      <div className="flex flex-col my-4 items-center relative">
        {loading && <RippleLoader />}
        <header className="w-1/2 my-4">
          <div className="flex items-center gap-2">
            <XMarkIcon
              className="size-5 font-bold text-gray-400"
              onClick={handleIconClick}
            />
            <p className="font-bold text-2xl text-nowrap">Edit AI Interview</p>
          </div>
        </header>
        <div className=" w-1/2 p-8 flex flex-col gap-4 shadow-md rounded-lg border">
          <p className="font-bold">Interview preferences</p>
          <SliderComponent
            title={"Difficulty level"}
            value={difficulty[1]}
            onChange={DifficultyLevelSetFunction}
            step={0}
            min={0}
            max={100}
          />
          <Secondary_Dropdown
            title={`Interview duration *`}
            options={dropdownValues}
            selectedValue={`${durationValue} mins`}
            handleSelection={TimerDropdownFunction}
          />
          {/* <div>
            <p>Custom question if any</p>
            <Input placeholder="Type here" className="" />
          </div> */}
          <div className="relative group inline-block w-full">
            <Button
              onClick={POST_Function}
              variant="cubic"
              className={` relative active:bg-[#5F6B7A] active:left-[0.18rem]  active:top-[0.18rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-160 text-sm font-medium font-helvetica-neue leading-tight w-full ${"bg-black text-white border border-slate-800 py-2.5"}`}
            >
              {loading ? (
                <div className="h-[18px] flex justify-center items-center">
                  <CustomSpinner />
                </div>
              ) : (
                "Edit AI Interview"
              )}
            </Button>
            <button
              className="absolute peer-active:bg-white inset-0 h-9 w-full bg-white border border-slate-800 -z-10 rounded-lg shadow-lg top-[0.25rem] left-[0.25rem] group-hover:top-[0.313rem] group-hover:left-[0.313rem]"
              id="shadow-button"
            ></button>
          </div>
        </div>
        <div className="flex flex-col w-1/2 p-8 gap-4 shadow-md rounded-lg border">
          {/* <Codinground /> */}
        </div>

        <Settings
          value={settingData}
          settingDataFunction={handleToggleChange}
        />
      </div>

      {/* {(loading) && <RippleLoader className={""} />} */}
    </>
  );
};

export default Page;
