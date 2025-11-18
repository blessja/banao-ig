"use client";

import { useRouter } from "next/navigation";
import { FC, MouseEventHandler, useEffect, useRef, useState } from "react";
import { HiringGroup, Round } from "@/lib/interfaces";
import { useToast } from "@/components/ui/use-toast";
import Button from "@/components/Button/Button";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";
import { CustomSpinner, GradientSparkle, RippleLoader } from "@/svg";
import { getToken } from "@/services/getToken";
import { createAIAssessment } from "@/services/assessment";
import { getSingleHiring } from "@/services/hiring";
import { updateHiring } from "@/store/slices/hiringSlice";
import { addHiring } from "@/store/slices/hiringSlice";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "next/navigation";

interface createProps {
  selectedRound: Round | null;
  thisGroup: HiringGroup | undefined;
  setLoading1: (loading: boolean) => void;
}

const CreateSection: FC<createProps> = ({ thisGroup, selectedRound, setLoading1 }) => {
  const params = useParams();
  const optionsRef = useRef<HTMLDivElement>(null);
  const [showOptions, setShowOptions] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState([
    false, // for fetching
    false, // for AI assessment
  ]);
  const { groupId, roundName } = params;
  const toggleShow: MouseEventHandler<HTMLButtonElement> = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowOptions((prev) => !prev);
  };
  const fetchCurrentGroup = async () => {
    setLoading((prev) => [true, prev[1]]);
    let id: any = groupId;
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
    } finally {
      setLoading((prev) => [false, prev[1]]);
    }
  };
  const chooseOption = async (
    str: "Assessment" | "AI Assessment" | "Interview" | "call"
  ) => {
    if (!thisGroup?.rounds || !selectedRound) {
      toast({
        description: `Please ${thisGroup ? "select" : "create"
          } a round for ${str}`,
        variant: "destructive",
      });
      setShowOptions(false);
      return;
    }
    if (str === "Interview") {
      // Store `thisGroup` in sessionStorage
      // console.log("Storing thisGroup in sessionStorage:", thisGroup);
      sessionStorage.setItem("thisGroup", JSON.stringify(thisGroup));
      router.push(
        `/dashboard/${thisGroup?.id}/${selectedRound?.id}/createInterview`
      );
      setShowOptions(false);
    }
    if (str === "AI Assessment") {
      try {
        // setLoading([loading[0], true]);
        setLoading1(true);
        // const response = await createAIAssessment(groupId);
        // await fetchCurrentGroup();
        // toast({
        //   description: "AI Assessment created successfully",
        //   variant: "success",
        // });
        // sessionStorage.setItem('assessmentData', JSON.stringify(response))
        router.push(
          `/dashboard/${thisGroup?.id}/${selectedRound.id}/createAssessment`
          // `/dashboard/${thisGroup?.id}/${selectedRound?.id}/editAssessment/ai`
        );
      } catch (error: any) {
        toast({
          description: error.message,
          variant: "destructive",
        });
      } finally {
        // setLoading([loading[0], false]);
        setLoading1(false);
      }
      setShowOptions(false);
      return;
    } else if (str === "Assessment") {
      router.push(
        `/dashboard/${thisGroup?.id}/${selectedRound?.id}/createAssessment`
      );
      setShowOptions(false);
    } else if (str === "Interview") {
      router.push(
        `/dashboard/${thisGroup?.id}/${selectedRound?.id}/createInterview`
      );
      setShowOptions(false);
    } else if (str === "call") {
      router.push(`/dashboard/${thisGroup?.id}/${selectedRound?.id}/createAiCall`)
    }
  };

  useEffect(() => {
    const outsideClickHandler = (e: MouseEvent) => {
      if (
        optionsRef.current &&
        !optionsRef.current.contains(e.target as Node)
      ) {
        setShowOptions(false);
      }
    };
    window.addEventListener("mousedown", outsideClickHandler);
    return () => {
      window.removeEventListener("mousedown", outsideClickHandler);
    };
  }, []);
  // if (loading[0] || loading[1] === true) return <RippleLoader />;
  return (
    <section className="max-w-[81rem] h-64 pl-4 pr-4 md:pl-[26rem] md:pr-[26rem] pt-8 md:pt-14 pb-18 bg-white rounded-lg border border-gray-200 justify-center items-center inline-flex mt-6 w-[90vw] relative">
      <div className="self-stretch flex-col justify-start items-center gap-4 inline-flex">
        <p className="text-slate-800 heading-6-regular">
          What Would You Like to Create?
        </p>
        <div className="justify-center items-start gap-4 flex-col md:flex-row inline-flex relative z-[1]">
          {/* <div className="relative w-full inline-block group">
            <Button
              onClick={() => chooseOption("call")}
              variant="cubic"
              className="whitespace-nowrap relative active:bg-[#5F6B7A] active:left-[0.18rem] active:top-[0.18rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-[0.90rem] before:-translate-x-full before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-105 bg-slate-800 border-white text-white text-sm font-medium font-helvetica-neue leading-tight gap-2 w-full min-w-56"
            >
              <p>Create AI Call Screening</p>
            </Button>
            <button
              className="absolute inset-0 h-9 w-full bg-white border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
              id="shadow-button"
            ></button>
          </div> */}
          <div ref={optionsRef} className="relative">
            <div className="relative w-full inline-block group">
              <Button
                onClick={() => chooseOption("AI Assessment")}
                variant="cubic"
                className=" relative active:bg-[#5F6B7A] active:left-[0.18rem]  active:top-[0.18rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-[0.90rem] before:-translate-x-full before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-105 bg-slate-800 border-white text-white text-sm font-medium font-helvetica-neue leading-tight gap-2 w-full min-w-60"
              >
                <p className="whitespace-nowrap">Create AI Assessment</p>

              </Button>
              <button
                className="absolute inset-0 h-9 w-full bg-white border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
                id="shadow-button"
              ></button>
            </div>

          </div>
          <div className="relative w-full inline-block group">
            <Button
              onClick={() => chooseOption("Interview")}
              variant="cubic"
              className=" relative active:bg-[#5F6B7A] active:left-[0.18rem] active:top-[0.18rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-[0.90rem] before:-translate-x-full before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-105 bg-slate-800 border-white text-white text-sm font-medium font-helvetica-neue leading-tight gap-2 w-full min-w-56"
            >
              <p>Create AI Interview</p>
            </Button>
            <button
              className="absolute inset-0 h-9 w-full bg-white border border-slate-800 -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
              id="shadow-button"
            ></button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CreateSection;
