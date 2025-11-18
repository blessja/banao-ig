"use client";

import React from "react";
import Button from "@/components/Button/Button";
import { moveCandidateToNextRoundAPI } from "@/services/candidate";
import { useToast } from "@/components/ui/use-toast";
interface moveNextProps {
  candidateId: number;
  roundId: number;
}

const MoveNextRound: React.FC<moveNextProps> = ({ candidateId, roundId }) => {
  const { toast } = useToast();
  const moveToNextRound = async () => {
    try {
      const resp = await moveCandidateToNextRoundAPI(roundId, [candidateId]);
      if (resp?.status && resp.status === "error") {
        toast({
          variant: "destructive",
          description: resp?.message ?? "Please create a new round first",
        });
        return;
      }
      toast({
        variant: "success",
        description: "Candidate moved successfully",
      });
    } catch (error: any) {
      console.log({ error });
      toast({
        variant: "destructive",
        description: error?.message ?? "Please create a new round first",
      });
    }
  };

  return (
    <div className="relative w-full inline-block group">
      <Button
        variant="cubic"
        onClick={moveToNextRound}
        className="relative active:bg-[#F8F8F8] peer active:left-[0.18rem]  active:top-[0.18rem] overflow-visible py-3.5 border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white  border text-slate-800 "
      >
        <span className="absolute inset-0 overflow-hidden">
          <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-105"></span>
        </span>
        <p>Move to next round</p>
      </Button>
      <button
        className="absolute inset-0 h-9 w-full peer-active:bg-white bg-black border border-black -z-10 rounded-lg shadow-lg top-[0.25rem] left-[0.25rem] group-hover:top-[0.313rem] group-hover:left-[0.313rem]"
        id="shadow-button"
      ></button>
    </div>
  );
};

export default MoveNextRound;
