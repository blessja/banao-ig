"use client";
import Button from "@/components/Button/Button";
import { cn } from "@/lib/utils";
import { Round } from "@/lib/interfaces";
import { FC, MouseEventHandler, useEffect, useRef, useState } from "react";
import { EllipsisHorizontalCircleIcon } from "@heroicons/react/24/solid";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import { toast } from "@/components/ui/use-toast";
import { CheckedCirlceIcon, CustomSpinner } from "@/svg";
import { getToken } from "@/services/getToken";
import { getSingleHiring } from "@/services/hiring";
import { addHiring, updateHiring } from "@/store/slices/hiringSlice";
import { MainState } from "@/store/store";

interface RoundButtonProps {
  groupId: number | undefined;
  index: number;
  tabLength: number;
  round: Round;
  selectedRound: Round | null;
  selectRound: (round: Round) => void | Promise<void>;
  setSelectedRoundNumber?: (number: any) => void | Promise<void>;
  setLoading1: (loading: boolean) => void;
  setAddingCandidate: (loading: boolean) => void;
}

const RoundButton: FC<RoundButtonProps> = ({
  setLoading1,
  setAddingCandidate,
  tabLength,
  groupId,
  round,
  index,
  selectRound,
  selectedRound,
  setSelectedRoundNumber,
}) => {
  const dispatch = useDispatch();
  const optionsRef = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const buttonRef = useRef<HTMLDivElement>(null);
  const toggleShow: MouseEventHandler<SVGSVGElement> = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setShow((prev) => !prev);
  };
  console.log("roundedit", groupId);
  const onEdit = () => {};

  const allHirings = useSelector((state: MainState) => state.hiringSlice);
  let getGroupFromSession = sessionStorage.getItem("addedGrp");
  const thisGroup = getGroupFromSession ? JSON.parse(getGroupFromSession) : {};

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

  const onDelete = async () => {
    // If the round is only in FE (not persisted), just remove from FE state
    // Heuristic: if round.id is missing or is a string like 'temp-' or similar, treat as FE-only
  // If id is a string (UUID), it's FE-only; if number, it's backend
  const isFrontendOnly = typeof round.id === 'string';
    if (isFrontendOnly) {
      try {
        setLoading1(true);
        // Use allHirings from useSelector for group lookup
        const groupIdToUse = groupId;
        const group = allHirings?.find((g: any) => g.id === groupIdToUse);
        if (group) {
          console.log('[FE DELETE] Original group:', group);
          const newRounds = (group.rounds || []).filter((r: any) => r.id !== round.id);
          console.log('[FE DELETE] Rounds after filter:', newRounds);
          const updatedGroup = { ...group, rounds: newRounds };
          // Update Redux
          dispatch({ type: 'hiring/updateHiring', payload: updatedGroup });
          setTimeout(() => {
            // Log the new state from useSelector (will update on next render)
            console.log('[FE DELETE] Redux groups after dispatch (useSelector):', allHirings);
          }, 200);
          // Update sessionStorage for hiringGroups
          if (typeof window !== 'undefined') {
            let hiringGroups = [];
            try {
              const stored = sessionStorage.getItem('hiringGroups');
              hiringGroups = stored ? JSON.parse(stored) : [];
            } catch (e) { hiringGroups = []; }
            const idx = hiringGroups.findIndex((g: any) => g.id === updatedGroup.id);
            if (idx !== -1) {
              hiringGroups[idx] = updatedGroup;
              sessionStorage.setItem('hiringGroups', JSON.stringify(hiringGroups));
              console.log('[FE DELETE] Updated hiringGroups in sessionStorage:', hiringGroups);
            } else {
              console.log('[FE DELETE] Group not found in sessionStorage:', updatedGroup.id, hiringGroups);
            }
          }
          toast({
            description: (
              <div className="flex gap-2 items-center">
                <CheckedCirlceIcon />
                <p>Draft round removed</p>
              </div>
            ),
            variant: "success",
          });
        } else {
          console.log('[FE DELETE] Group not found for id:', groupIdToUse, allHirings);
          if (allHirings) {
            console.log('[FE DELETE] All available group IDs:', allHirings.map((g: any) => g.id));
          }
        }
      } catch (error) {
        console.error("Error deleting FE round:", error);
      } finally {
        setLoading1(false);
      }
      setShow(false);
      return;
    }
    // Else, backend round: call API as before
    try {
      setLoading1(true);
      let token = await getToken();
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/round/${round.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      const data = await response.json();
      setShow(false);
      if (!response.ok) {
        console.log("Error fetching hiring groups:", response);
        throw new Error(`HTTP error! Status: ${response.status}`);
      } else if (data.status === "error") {
        toast({
          description: data.message,
          variant: "destructive",
        });
      } else {
        toast({
          description: (
            <div className="flex gap-2 items-center">
              <CheckedCirlceIcon />
              <p>Round Deleted Successfully</p>
            </div>
          ),
          variant: "success",
        });
        fetchCurrentGroup();
        return data;
      }
    } catch (error) {
      console.error("Error fetching hiring groups:", error);
      return null;
    } finally {
      setLoading1(false);
    }
  };

  useEffect(() => {
    const outsideClickHandler = (e: MouseEvent) => {
      // Check if click is outside both the button and the dropdown
      if (
        optionsRef.current &&
        !optionsRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setShow(false);
      }
    };

    if (show) {
      window.addEventListener("mousedown", outsideClickHandler);
    }

    return () => {
      window.removeEventListener("mousedown", outsideClickHandler);
    };
  }, [show]);

  return (
    <>
      <div className="relative" ref={buttonRef}>
        <div className="relative group flex-shrink-0">
          <Button
            onClick={() => {
              selectRound(round);
              setSelectedRoundNumber?.(index + 1);
              setAddingCandidate(false);
            }}
            key={index}
            variant="simple"
            className={cn(
              "text-black text-sm font-bold font-inter leading-tight whitespace-nowrap flex items-center justify-between min-w-0 px-4 py-2",
              round.id === selectedRound?.id ? "bg-blue-50" : "bg-neutral-50",
              "min-w-[8rem]"
            )}
          >
            <p className={cn("truncate")}>
              Round {index + 1} - {round.round_type}
            </p>
            {round.id === selectedRound?.id ? null : (
              <EllipsisHorizontalCircleIcon
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShow((prev) => !prev);
                }}
                className={cn(
                  "size-5 flex-shrink-0 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity ml-2 cursor-pointer",
                  show && "text-gray-400 opacity-100"
                )}
              />
            )}
            {round.updates && (
              <div className="size-2 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full absolute top-2 right-2" />
            )}
          </Button>
        </div>
      </div>

      {/* Portal dropdown to body to avoid overflow clipping */}
      {show && typeof document !== "undefined" && (
        <div
          ref={optionsRef}
          className="fixed flex flex-col py-2 bg-white border border-gray-200 rounded-lg shadow-lg z-[9999] min-w-[11rem]"
          style={{
            top: buttonRef.current
              ? buttonRef.current.getBoundingClientRect().bottom +
                window.scrollY +
                4 +
                "px"
              : "0px",
            left: buttonRef.current
              ? index < tabLength / 2
                ? buttonRef.current.getBoundingClientRect().left +
                  window.scrollX +
                  "px"
                : buttonRef.current.getBoundingClientRect().right +
                  window.scrollX -
                  176 +
                  "px" // 176px is min-w-[11rem]
              : "0px",
          }}
        >
          <Link
            href={
              round.round_type === "Assessment"
                ? `/dashboard/${groupId}/${round.id}/editAssessment/manual`
                : round.round_type === "Call Screening"
                ? `/dashboard/${groupId}/${round.id}/editAiCall`
                : `/dashboard/${groupId}/${round.id}/editInterview`
            }
            className="w-full h-12 px-4 py-3.5 justify-start items-center gap-2 inline-flex hover:bg-indigo-50 cursor-pointer"
            onClick={() => setShow(false)}
          >
            <p className="text-sm font-normal font-inter leading-tight text-slate-800">
              Edit
            </p>
          </Link>

          <button
            onClick={() => {
              onDelete();
              setShow(false);
            }}
            className="w-full h-12 px-4 py-3.5 justify-start items-center gap-2 inline-flex hover:bg-indigo-50 cursor-pointer"
          >
            <p className="text-sm font-normal font-inter leading-tight text-red-600">
              {loading ? (
                <div className="h-[18px] w-36 flex justify-center items-center">
                  <CustomSpinner />
                </div>
              ) : (
                "Delete"
              )}
            </p>
          </button>
        </div>
      )}
    </>
  );
};

export default RoundButton;