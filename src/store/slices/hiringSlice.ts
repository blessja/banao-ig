import { Candidate, HiringGroup, Role, Round } from "@/lib/interfaces";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { create } from "domain";

type hiringSliceI = HiringGroup[];

let initialState: hiringSliceI = [];

if (typeof window !== "undefined") {
  let getGroupFromSession = sessionStorage.getItem("hiringGroups");
  let getGroupFromSessionParse;
  
  try {
    getGroupFromSessionParse =
      getGroupFromSession && getGroupFromSession !== "undefined"
        ? JSON.parse(getGroupFromSession)
        : [];
  } catch (error) {
    console.error("Error parsing hiringGroups:", error);
    getGroupFromSessionParse = [];
  }
  initialState = getGroupFromSessionParse;
}

console.log("initialState", initialState);

const hiringSlice = createSlice({
  name: "hiring",
  initialState,
  reducers: {
    //set hiring group data
    setHiringGroups: (state, action: PayloadAction<HiringGroup[]>) => {
      if (typeof window !== "undefined") {
        sessionStorage.setItem("hiringGroups", JSON.stringify(action.payload));
      }
      return action.payload;
    },
    // Create a new hiring
    addHiring: (state, action: PayloadAction<HiringGroup>) => {
      if (typeof window !== "undefined") {
        sessionStorage.setItem("addedGrp", JSON.stringify(action.payload));
      }
      state.push(action.payload);
    },
    // Update a hiring
    updateHiring: (state, action: PayloadAction<HiringGroup>) => {
      const index = state.findIndex(
        (hiring) => hiring.id === action.payload.id
      );
      if (index !== -1) {
        state[index] = action.payload;
      }
    },
    // Delete a hiring
    deleteHiring: (state, action: PayloadAction<number | undefined>) => {
      return state.filter((hiring) => hiring.id !== action.payload);
    },
    // Create a new round for a specific hiring
    addRound: (
      state,
      action: PayloadAction<{ hiringId: number | undefined; round: any }>
    ) => {
      const hiring = state.find((h) => h.id === action.payload.hiringId);
      if (hiring) {
        if (!hiring.rounds) {
          hiring.rounds = [];
        }
        hiring.rounds.push(action.payload.round);
      }
    },
    // Update a round for a specific hiring
    updateRound: (
      state,
      action: PayloadAction<{ hiringId: number | undefined; round: Round }>
    ) => {
      const hiring = state.find((h) => h.id === action.payload.hiringId);
      if (hiring && hiring.rounds) {
        const roundIndex = hiring.rounds.findIndex(
          (r) => r.id === action.payload.round.id
        );
        if (roundIndex !== -1) {
          hiring.rounds[roundIndex] = action.payload.round;
        }
      }
    },
    // Delete a round for a specific hiring
    deleteRound: (
      state,
      action: PayloadAction<{ hiringId: number | undefined; roundId: number }>
    ) => {
      const hiring = state.find((h) => h.id === action.payload.hiringId);
      if (hiring && hiring.rounds) {
        hiring.rounds = hiring.rounds.filter(
          (r) => r.id !== action.payload.roundId
        );
      }
    },
    // Create a new candidate for a specific round in a specific hiring
    addCandidate: (
      state,
      action: PayloadAction<{
        hiringId: number | undefined;
        roundId: number;
        candidate: Candidate;
      }>
    ) => {
      const hiring = state.find((h) => h.id === action.payload.hiringId);
      if (hiring && hiring.rounds) {
        const round = hiring.rounds.find(
          (r) => r.id === action.payload.roundId
        );
        if (round) {
          if (!round.candidates) {
            round.candidates = [];
          }
          round.candidates.push(action.payload.candidate);
        }
      }
    },
    // Create new candidates for a specific round in a specific hiring
    addMultipleCandidates: (
      state,
      action: PayloadAction<{
        hiringId: number | undefined;
        roundId: number;
        candidates: Candidate[];
      }>
    ) => {
      const hiring = state.find((h) => h.id === action.payload.hiringId);
      if (hiring && hiring.rounds) {
        const round = hiring.rounds.find(
          (r) => r.id === action.payload.roundId
        );
        if (round) {
          if (!round.candidates) {
            round.candidates = [];
          }
          round.candidates = round.candidates.concat(action.payload.candidates);
        }
      }
    },
    // set all candidates for a specific round in a specific hiring
    setAllCandidates: (
      state,
      action: PayloadAction<{
        hiringId: number | undefined;
        roundId: number;
        candidates: Candidate[];
      }>
    ) => {
      const hiring = state.find((h) => h.id === action.payload.hiringId);
      if (hiring && hiring.rounds) {
        const round = hiring.rounds.find(
          (r) => r.id === action.payload.roundId
        );
        if (round) {
          if (!round.candidates) {
            round.candidates = [];
          }
          round.candidates = action.payload.candidates;
        }
      }
    },
    // Update a candidate for a specific round in a specific hiring
    // updateCandidate: (
    //   state,
    //   action: PayloadAction<{
    //     hiringId: number;
    //     roundId: number;
    //     candidate: Candidate;
    //   }>
    // ) => {
    //   const hiring = state.find((h) => h.id === action.payload.hiringId);
    //   if (hiring && hiring.rounds) {
    //     const round = hiring.rounds.find(
    //       (r) => r.id === action.payload.roundId
    //     );
    //     if (round && round.candidates) {
    //       const candidateIndex = round.candidates.findIndex(
    //         (c) => c.id === action.payload.candidate.id
    //       );
    //       if (candidateIndex !== -1) {
    //         round.candidates[candidateIndex] = action.payload.candidate;
    //       }
    //     }
    //   }
    // },

    updateCandidate: (
      state,
      action: PayloadAction<{
        hiringId: number;
        roundId: number;
        candidate: Candidate;
      }>
    ) => {
      const hiringIndex = state.findIndex(
        (h) => h.id === action.payload.hiringId
      );

      if (hiringIndex !== -1) {
        const roundIndex = state[hiringIndex].rounds?.findIndex(
          (r) => r.id === action.payload.roundId
        );

        if (
          roundIndex !== -1 &&
          state[hiringIndex].rounds &&
          roundIndex != undefined
        ) {
          const candidateIndex = state[hiringIndex].rounds[
            roundIndex
          ].candidates?.findIndex(
            (c) =>
              c.id == action.payload.candidate.id ||
              c.candidate_id == action.payload.candidate.id
          );

          if (
            candidateIndex !== -1 &&
            state[hiringIndex].rounds[roundIndex].candidates &&
            candidateIndex != undefined
          ) {
            state[hiringIndex].rounds[roundIndex].candidates[candidateIndex] =
              action.payload.candidate;
          }
        }
      }
    },

    // Delete a candidate for a specific round in a specific hiring
    deleteCandidate: (
      state,
      action: PayloadAction<{
        hiringId: number;
        roundId: number;
        candidateId: number;
      }>
    ) => {
      const hiring = state.find((h) => h.id === action.payload.hiringId);
      if (hiring && hiring.rounds) {
        const round = hiring.rounds.find(
          (r) => r.id === action.payload.roundId
        );
        if (round && round.candidates) {
          round.candidates = round.candidates.filter(
            (c) => c.id !== action.payload.candidateId
          );
        }
      }
    },
    deleteMultipleCandidates: (
      state,
      action: PayloadAction<{
        hiringId: number;
        roundId: number;
        candidateIds: number[];
      }>
    ) => {
      const hiring = state.find((h) => h.id === action.payload.hiringId);
      if (hiring && hiring.rounds) {
        const round = hiring.rounds.find(
          (r) => r.id === action.payload.roundId
        );
        if (round && round.candidates) {
          const candidateIds = action.payload.candidateIds.filter(
            (id): id is number => id !== undefined
          );
          round.candidates = round.candidates.filter(
            (c) =>
              !candidateIds.includes(c.id ?? -1) &&
              !candidateIds.includes(c.candidate_id ?? -1)
          );
        }
      }
    },
    toggleCandidateChecked: (
      state,
      action: PayloadAction<{
        hiringId: number | undefined;
        roundId: number;
        candidateId: number | undefined;
      }>
    ) => {
      const hiring = state.find((h) => h.id === action.payload.hiringId);
      if (hiring && hiring.rounds) {
        const round = hiring.rounds.find(
          (r) => r.id === action.payload.roundId
        );
        if (round && round.candidates) {
          const candidate = round.candidates.find(
            (c) => c.candidate_id === action.payload.candidateId
          );
          if (candidate) {
            candidate.checked = !candidate.checked;
          }
        }
      }
    },
    toggleAllCandidatesChecked: (
      state,
      action: PayloadAction<{
        hiringId: number | undefined;
        roundId: number;
        checked: boolean;
      }>
    ) => {
      const hiring = state.find((h) => h.id === action.payload.hiringId);
      if (hiring && hiring.rounds) {
        const round = hiring.rounds.find(
          (r) => r.id === action.payload.roundId
        );
        if (round && round.candidates) {
          round.candidates.forEach((candidate) => {
            candidate.checked = action.payload.checked;
          });
        }
      }
    },
    transferCandidatesAboveScore: (
      state,
      action: PayloadAction<{
        hiringId: number | undefined;
        fromRoundId: number;
        toRoundId: number;
        scoreThreshold: number;
      }>
    ) => {
      const hiring = state.find((h) => h.id === action.payload.hiringId);
      if (hiring && hiring.rounds) {
        const fromRound = hiring.rounds.find(
          (r) => r.id === action.payload.fromRoundId
        );
        const toRound = hiring.rounds.find(
          (r) => r.id === action.payload.toRoundId
        );
        if (fromRound && toRound && fromRound.candidates) {
          const candidatesToTransfer = fromRound.candidates.filter(
            (c) =>
              c.score !== undefined && c.score > action.payload.scoreThreshold
          );
          if (candidatesToTransfer.length > 0) {
            if (!toRound.candidates) {
              toRound.candidates = [];
            }
            toRound.candidates.push(...candidatesToTransfer);
            fromRound.candidates = fromRound.candidates.filter(
              (c) => !candidatesToTransfer.includes(c)
            );
          }
        }
      }
    },
  },
});

export const {
  addHiring,
  updateHiring,
  deleteHiring,
  addRound,
  updateRound,
  deleteRound,
  addCandidate,
  addMultipleCandidates,
  setAllCandidates,
  updateCandidate,
  deleteCandidate,
  deleteMultipleCandidates,
  toggleCandidateChecked,
  toggleAllCandidatesChecked,
  transferCandidatesAboveScore,
  setHiringGroups,
} = hiringSlice.actions;

export default hiringSlice.reducer;
