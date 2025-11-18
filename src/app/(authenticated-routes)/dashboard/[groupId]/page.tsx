"use client";
import { v4 as uuidv4 } from "uuid";
import { useToast } from "@/components/ui/use-toast";
import {
  ApiResponseLinkStatus,
  CadidateForPosting,
  Candidate,
  PayloadForTest,
  Round,
} from "@/lib/interfaces";
import {
  addCandidateAPI,
  addCandidateFromExcelAPI,
  deleteCandidatesAPI,
  moveCandidateToNextRoundAPI,
} from "@/services/candidate";
import { getSingleHiring } from "@/services/hiring";
import {
  checkInterviewSendStatus,
  sendInterviewAPI,
} from "@/services/interview";
import {
  addCandidate,
  addHiring,
  addMultipleCandidates,
  addRound,
  deleteMultipleCandidates,
  toggleAllCandidatesChecked,
  toggleCandidateChecked,
  updateHiring,
  updateCandidate,
} from "@/store/slices/hiringSlice";
import { updateSelectedRound } from "@/store/slices/siteSlice";
import { MainState } from "@/store/store";
import { RippleLoader } from "@/svg";
import { notFound, useParams } from "next/navigation";
import React, { FC, use, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Filter, initialFilters } from "../../../../../constants";
import AddCandidate from "./components/add-candidate";
import CreateSection from "./components/create";
import SearchFilters from "./components/search-filter";
import Table from "./components/table";
import TopBar from "./components/top-bar";
import { useRouter } from "next/navigation";
import { resolve } from "path";
interface pageProps {
  params: {
    groupId: string;
  };
}

const Page: FC<pageProps> = ({ params }) => {
  const { groupId } = useParams();
  const router = useRouter();
  const dispatch = useDispatch();
  const allHirings = useSelector((state: MainState) => state.hiringSlice);
  const { selectedRound } = useSelector((state: MainState) => state.siteSlice);
  // const [ thisGroup , setThisGroup ] = useState(allHirings.find(
  //   (obj: any) => obj.id === Number(params.groupId)
  // ))
  const thisGroup = allHirings.find(
    (obj: any) => obj.id === Number(params.groupId)
  );

  // console.warn("this group", thisGroup);
  const [choosedRound, setChoosedRound] = useState<Round | null>(null);
  const [showOptions, setShowOptions] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [loadingCandidates, setLoadingCandidates] = useState<boolean>(false);
  const [allFilters, setAllFilters] = useState<Filter[]>(initialFilters);
  const [min, setMin] = useState<number | undefined>();
  const [max, setMax] = useState<number | undefined>();
  const [addingCandidate, setAddingCandidate] = useState<boolean>(false);
  const [filterCandidates, setFilterCandidates] = useState<boolean>(false);
  const [searchCandidates, setSearchCandidates] = useState<boolean>(false);
  const [updateCandidateLocal, setUpdateCandidate] = useState<boolean>(false);
  const [interviewSentIds, setInterviewSendIds] = useState<number[]>([]);
  const [movigToNextRound, setMovingToNextRound] = useState(false);
  const [sendInterviewLoading, setSendInterviewLoading] =
    useState<boolean>(false);
  const [searchStr, setSearchStr] = useState<string>("");
  const [loading, setLoading] = useState<boolean | "Not Found">(
    !thisGroup || !thisGroup?.rounds
  );
  const [sending, setSending] = useState<boolean>(false);
  const [selectedRoundNumber, setSelectedRoundNumber] = useState<number>(() => {
    if (thisGroup && thisGroup.rounds && thisGroup.rounds.length === 0)
      return -1;
    else return 1;
  });
  useEffect(() => {
    if (choosedRound && thisGroup) {
      dispatch(
        updateSelectedRound(
          thisGroup?.rounds?.find((obj) => obj.id === choosedRound?.id) || null
        )
      );
    }
  }, [thisGroup, choosedRound, dispatch]);

  // Debug useEffect to monitor hiring state changes
  useEffect(() => {
    console.log("Hiring state changed:", allHirings);
    console.log("Current thisGroup:", thisGroup);
    console.log("Current selectedRound candidates:", selectedRound?.candidates);
  }, [allHirings, thisGroup, selectedRound?.candidates]);

  const selectRound = (round: Round) => {
    setChoosedRound(round);
  };

  const PickedSeletedRound =
    thisGroup?.rounds?.find((obj) => obj.id === selectedRound?.id) || null;

  const atleastOneChecked = PickedSeletedRound?.candidates?.some(
    (obj: Candidate) => obj.checked === true
  );
  // the selectedRound state was not getting updated properly so using the extracted PickedSeletedRound
  const allChecked = PickedSeletedRound?.candidates?.every(
    (obj: Candidate) => obj.checked === true
  );

  const optionsRef = useRef<HTMLDivElement>(null);
  const fileUploadRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const startExcelImport = () => {
    fileUploadRef.current?.click();
    setShowOptions(false);
  };

  const showAddCandidate = () => {
    setAddingCandidate(true);
    setShowOptions(false);
  };

  const removeCandidates = async () => {
    if (selectedRound && thisGroup) {
      const PickedSeletedRound =
        thisGroup?.rounds?.find((obj) => obj.id === selectedRound?.id) || null;

      const checkedCandidateIds: number[] =
        PickedSeletedRound?.candidates
          ?.filter((candidate: Candidate) => candidate.checked === true)
          .map((candidate: Candidate) => {
            // Prefer `candidate_id`, fallback to `id` if `candidate_id` is not available
            const id = candidate.id ?? candidate.candidate_id;
            if (id !== undefined) {
              return id;
            }

            // console.warn(
            //   `Skipping candidate without valid ID: ${candidate.name}`
            // );
            return null;
          })
          // Filter out any null values from the resulting array
          .filter((id): id is number => id !== null) || [];
      setShowOptions(false);
      setLoadingCandidates(true);
      try {
        const resp = await deleteCandidatesAPI(
          checkedCandidateIds,
          selectedRound.id
        );
        if (resp.status && resp.status === "error") {
          toast({
            variant: "destructive",
            description:
              resp?.message ??
              "Some error occured during the removal of candidate",
          });
          return;
        }
        dispatch(
          deleteMultipleCandidates({
            hiringId: thisGroup.id as number,
            roundId: selectedRound.id as number,
            candidateIds: checkedCandidateIds,
          })
        );
        toast({
          variant: "success",
          description: "Candidate removed successfully",
        });
      } catch (error: any) {
        console.log({ error });
        toast({
          variant: "destructive",
          description:
            error?.message ??
            "Some error occured during the removal of candidate",
        });
      }
      setLoadingCandidates(false);
    }
  };

  const fetchCurrentGroup = async () => {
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
    }
  };

  // just for dev purpose , from api coming diff type of res
  function mapApiStatus(
    status: string
  ): "Not Finished" | "Not Sent" | "Sent" | "Finished" | undefined {
    switch (status) {
      case "not_finished":
        return "Not Finished";
      case "not_sent":
        return "Not Sent";
      case "sent":
        return "Sent";
      case "finished":
        return "Finished";
      default:
        return undefined;
    }
  }

  const sendInterview = async () => {
    // console.log("SR", selectedRound);
    setSendInterviewLoading(true);

    const currentRound = thisGroup?.rounds?.find(
      (item) => item.id == selectedRound?.id
    );
    if (!currentRound) {
      return;
    }
const checkedCandidateIds: number[] = (currentRound.candidates ?? [])
  .filter(
    (candidate) => 
      candidate.checked && 
      candidate.candidate_id !== undefined &&
      candidate.status !== "Sent" &&
      candidate.status !== "Finished" &&
      candidate.status !== "Not Finished"
  )
  .map((candidate) => candidate.candidate_id!);

    if (!checkedCandidateIds) {
      return;
    }

    if (selectedRound?.id) {
      const deadlineDate = new Date();
      deadlineDate.setDate(deadlineDate.getDate() + 3);
      deadlineDate.setHours(23, 59, 59, 0);

      const payload: PayloadForTest = {
        round_id: selectedRound.id,
        deadline: deadlineDate.toISOString(),
        candidate_ids: checkedCandidateIds,
      };
      // checkedCandidateIds.forEach((cid) => {
      //   const existingCandidate = thisGroup?.rounds
      //     ?.find((r: any) => r.id === selectedRound.id)
      //     ?.candidates?.find((c) => c.id === cid || c.candidate_id === cid);

      //   const optimisticCandidate: Candidate = {
      //     ...(existingCandidate || {}),
      //     name: existingCandidate?.name || `Candidate ${cid}`,
      //     token: "Link is being generated",
      //     status: "Not Sent",
      //     id: cid,
      //     candidate_id: cid,
      //     checked: false,
      //     deadline: deadlineDate.toISOString(),
      //   };

      //   dispatch(
      //     updateCandidate({
      //       hiringId: thisGroup?.id!,
      //       roundId: selectedRound.id!,
      //       candidate: optimisticCandidate,
      //     })
      //   );
      // });

      const pollingInterval = 5000;
      const maxPollingTime = 5 * 60 * 1000;
      const startTime = Date.now();
      const polling = setInterval(async () => {
        if (selectedRound?.id && thisGroup?.id) {
          try {
            const res = await checkInterviewSendStatus({
              round_id: selectedRound.id,
              candidate_ids: checkedCandidateIds,
            });

            // console.log('Interview Send Status Response:', res);

            let allCandidatesFound = true;

            if (res) {
              const apiRes: ApiResponseLinkStatus = res;

              apiRes.data.forEach((item) => {
                // console.log('Processing Item:', item);
                // console.log("status321", item?.data?.status);

                const round = thisGroup.rounds?.find(
                  (r: any) => r.id === selectedRound.id
                );
                const existingCandidate = round?.candidates?.find(
                  (c) =>
                    c.id === item.candidate_id ||
                    c.candidate_id === item.candidate_id
                );

                let updatedCandidate: Candidate | null = null;
                // console.log("existing candidate:", existingCandidate);

                if (item?.status === "found" && item.data?.token) {
                  updatedCandidate = {
                    ...(existingCandidate || {}),
                    name:
                      existingCandidate?.name ||
                      `Candidate ${item.candidate_id}`,
                    token: item.data.token,
                    status:
                      item.data.status == "Not Finished"
                        ? item.data.status
                        : item.data.status == "Sent"
                        ? "Sent"
                        : "Not Sent",
                    id: item.candidate_id,
                    candidate_id: item.candidate_id,
                    checked: false,
                    deadline: item.data.deadline,
                  };

                  // Remove candidate ID from interviewSentIds when token is found
                  if (interviewSentIds.includes(item.candidate_id)) {
                    setInterviewSendIds((prev) =>
                      prev.filter((id) => id !== item.candidate_id)
                    );
                  }
                } else {
                  allCandidatesFound = false;
                  if (Date.now() - startTime >= maxPollingTime) {
                    updatedCandidate = {
                      ...(existingCandidate || {}),
                      name:
                        existingCandidate?.name ||
                        `Candidate ${item.candidate_id}`,
                      status: "Not Sent",
                      id: item.candidate_id,
                      candidate_id: item.candidate_id,
                      checked: false,
                    };
                  }
                }

                // console.log("Updated Candidate:", updatedCandidate);

                if (updatedCandidate) {
                  dispatch(
                    updateCandidate({
                      hiringId: thisGroup.id!,
                      roundId: selectedRound.id!,
                      candidate: updatedCandidate,
                    })
                  );
                }
              });
            }
            if (
              allCandidatesFound ||
              Date.now() - startTime >= maxPollingTime
            ) {
              // console.log("Stopping polling");
              clearInterval(polling);
            }
          } catch (error) {
            console.error("Error checking interview send status:", error);
          }
        }
      }, pollingInterval);

      try {
        const resp = await sendInterviewAPI(payload);

        await fetchCurrentGroup();
        if (!resp) {
          toast({
            variant: "destructive",
            description:
              resp?.message ?? "Some error occurred, Interview may not be sent",
          });
          return;
        }
        if (resp.status === "error") {
          toast({
            variant: "destructive",
            description: resp.message,
          });
          return;
        }

        setInterviewSendIds(payload.candidate_ids);
        if (selectedRound.round_type === "Assessment") {
          toast({
            variant: "success",
            description: "Assessment sent successfully",
          });
        } else if (selectedRound.round_type == "Interview") {
          toast({
            variant: "success",
            description: "Interview sent successfully",
          });
        } else if (selectedRound.round_type === "Call Screening") {
          toast({
            variant: "success",
            description: "Ai Call Screening sent successfully",
          });
        }
      } catch (error) {
        console.log({ error });
        toast({
          variant: "destructive",
          description: "Some error occurred, Interview may not be sent",
        });
      } finally {
        setSendInterviewLoading(false);
      }
    }
    setSendInterviewLoading(false);
  };

  const moveToNextRound = async () => {
    const checkedCandidateIds: number[] =
      selectedRound?.candidates
        ?.filter((candidate: Candidate) => candidate.checked === true)
        .map((candidate: Candidate) => {
          const id = candidate.id ?? candidate.candidate_id;
          if (id !== undefined) {
            return id;
          }

          console.warn(
            `Skipping candidate without valid ID: ${candidate.name}`
          );
          return null;
        })
        .filter((id): id is number => id !== null) || [];

    if (selectedRound?.id) {
      setMovingToNextRound(true);
      try {
        const resp = await moveCandidateToNextRoundAPI(
          selectedRound.id,
          checkedCandidateIds
        );
        if (resp?.status && resp.status === "error") {
          toast({
            variant: "destructive",
            description:
              resp?.message ?? "Some error occurred, Interview may not be sent",
          });
          return;
        }
        toast({
          variant: "success",
          description: "Candidate moved successfully",
        });
        const currentIndex = thisGroup?.rounds?.findIndex(
          (round) => round.id === selectedRound?.id
        );
        let navRound = null;
        console.log(
          "shifting round ............",
          currentIndex &&
            currentIndex >= 0 &&
            thisGroup &&
            thisGroup.rounds &&
            thisGroup.rounds[currentIndex + 1]
        );
        if (
          currentIndex !== undefined &&
          currentIndex !== null &&
          currentIndex >= 0 &&
          thisGroup?.rounds?.[currentIndex + 1]
        ) {
          navRound = thisGroup.rounds[currentIndex + 1];
        }
        if (navRound) {
          selectRound(navRound);
          if (currentIndex) setSelectedRoundNumber?.(currentIndex + 1);
        } else {
          console.log(
            "No refernce found for the main round to move the candidates"
          );
        }
      } catch (error: any) {
        console.log({ error });
        toast({
          variant: "destructive",
          description:
            error?.message ?? "Some error occurred, Interview may not be sent",
        });
      } finally {
        setMovingToNextRound(false);
      }
    }
  };

  const allOptions: {
    text: string;
    onClick?: () => void | Promise<void>;
    textColor?: string;
  }[] = atleastOneChecked
    ? [
        {
          text: "Move to next round",
          onClick: () => {
            toggleShow();
            moveToNextRound();
          },
        },
        {
          text: "Remove candidates",
          textColor: "text-red-600",
          onClick: removeCandidates,
        },
        /*	{ text: "Add a new candidate", onClick: showAddCandidate },
        { text: "Add from excel", onClick: startExcelImport }, */
      ]
    : [
        { text: "Add a new candidate", onClick: showAddCandidate },
        { text: "Add from excel", onClick: startExcelImport },
      ];

  const cancelAddingCandidate: () => void = () => {
    setAddingCandidate(false);
  };

  const addCandidateToData = async (obj: Omit<Candidate, "id">) => {
    if (thisGroup && thisGroup.hr_id && thisGroup.id && selectedRound?.id) {
      setLoadingCandidates(true);
      const candidateData: CadidateForPosting = {
        name: obj.name,
        email: obj.email as string,
        hiring_group_id: thisGroup.id as number,
        round_id: selectedRound?.id as number,
        phone: obj.phone,
      };
      try {
        const response = await addCandidateAPI(candidateData);
        dispatch(
          addCandidate({
            hiringId: thisGroup.id,
            roundId: selectedRound.id,
            candidate: response.data.candidate,
          })
        );
        setAddingCandidate(false);
        toast({
          variant: "success",
          description: "Added candidate successfully",
        });
      } catch (error) {
        toast({
          variant: "destructive",
          description: "Email already exists",
        });
      }
      setLoadingCandidates(false);
    }
  };

  const toggleShow = () => {
    setShowOptions((prev) => !prev);
  };

  const toggleFilterShow = (bool?: boolean) => {
    if (bool) {
      setShowFilters(bool);
      return;
    } else {
      setShowFilters((prev) => !prev);
    }
  };

  const applyFilters = (bool?: boolean) => {
    if (showFilters) {
    setFilterCandidates((prev) => !prev); 
    }
    setShowFilters(false);
  };

  const updateFilterShow = (bool: boolean) => {
    setShowFilters(bool);
  };

  const toggleCandidateSelection = (obj: Candidate) => {
    console.log("got the obj", obj);

    if (thisGroup && selectedRound?.id) {
      dispatch(
        toggleCandidateChecked({
          hiringId: thisGroup.id,
          roundId: selectedRound.id,
          candidateId: obj.candidate_id,
        })
      );
      // dispatch(
      //   updateSelectedRound(
      //     thisGroup?.rounds?.find((obj) => obj.id === selectedRound?.id) || null
      //   )
      // );
    }
  };

  const toggleFilterSelection = (i: number, j: number) => {
    setAllFilters((prev) =>
      prev.map((ftr, numI) => {
        if (numI === i) {
          return {
            ...ftr,
            filters: ftr.filters.map((filter, numJ) => {
              if (numJ === j) {
                return {
                  ...filter,
                  checked: !filter.checked,
                };
              }
              return filter;
            }),
          };
        }
        return ftr;
      })
    );
  };

  const toggleFilterSelectionChip = (i: number, j: number) => {
    setAllFilters((prev) =>
      prev.map((ftr, numI) => {
        if (numI === i) {
          return {
            ...ftr,
            filters: ftr.filters.map((filter, numJ) => {
              if (numJ === j) {
                return {
                  ...filter,
                  checked: !filter.checked,
                };
              }
              return filter;
            }),
          };
        }
        return ftr;
      })
    );
    setFilterCandidates((prev) => !prev);
  };

  const selectUnselectAll = () => {
    if (thisGroup && selectedRound?.id) {
      if (atleastOneChecked) {
        dispatch(
          toggleAllCandidatesChecked({
            hiringId: thisGroup?.id,
            roundId: selectedRound?.id,
            checked: false,
          })
        );
      } else {
        dispatch(
          toggleAllCandidatesChecked({
            hiringId: thisGroup?.id,
            roundId: selectedRound?.id,
            checked: true,
          })
        );
      }
    }
  };

  function debounce<T extends (...args: any[]) => void>(
    func: T,
    wait: number
  ): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout;
    return (...args: Parameters<T>): void => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  }

  const onSearchChange = debounce((str: string) => {
    setSearchStr(str);
    setSearchCandidates((prev) => !prev);
  }, 300);

  const clearAllColumnFilters = (i: number) => {
    setAllFilters((prev) => {
      const newData = prev.map((obj, int) => {
        if (int === i) {
          return {
            ...obj,
            filters: obj.filters.map((ftr) => ({ ...ftr, checked: false })),
          };
        } else {
          return obj;
        }
      });
      return newData;
    });
  };

  const handleImportFromExcel = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (
      event.target.files &&
      event.target.files[0] &&
      thisGroup?.id &&
      thisGroup?.hr_id &&
      selectedRound?.id
    ) {
      setLoadingCandidates(true);
      try {
        const resp = await addCandidateFromExcelAPI(
          event.target.files[0],
          thisGroup?.id,
          selectedRound?.id
        );

        console.log("Excel import response:", resp);
        console.log("thisGroup:", thisGroup);
        console.log("selectedRound:", selectedRound);

        // Check if the response indicates no new candidates to add
        if (resp?.message === "No new candidates to add") {
          toast({
            description:
              "No new candidates to add. All candidates from the Excel file already exist.",
            variant: "default",
          });
        }
        // Update Redux state with the new candidates
        else if (resp?.data && Array.isArray(resp.data)) {
          const currentDateTime = new Date().toISOString().slice(0, -1) + "0";
          const newCandidates = resp.data.map((candidate: any) => ({
            id: candidate.candidate_id,
            candidate_id: candidate.candidate_id,
            name: candidate.name,
            email: candidate.email,
            phone: candidate.phone || null,
            status: candidate.status,
            score: candidate.score,
            token: candidate.token || null,
            deadline: candidate.deadline || null,
            created_at: currentDateTime,
            checked: false, // Default value for UI state
          }));

          console.log("Mapped candidates:", newCandidates);
          console.log(
            "Dispatching with hiringId:",
            thisGroup.id,
            "roundId:",
            selectedRound.id
          );

          dispatch(
            addMultipleCandidates({
              hiringId: thisGroup.id,
              roundId: selectedRound.id,
              candidates: newCandidates,
            })
          );

          toast({
            description: `${resp.data.length} candidates added successfully!`,
            variant: "success",
          });
        }

        event.target.files = null;
        event.target.value = "";
        if (fileUploadRef.current) {
          fileUploadRef.current.value = "";
          fileUploadRef.current.files = null;
        }
        setLoadingCandidates(false);
      } catch (error) {
        console.log({ error });
        toast({
          description:
            "No new candidates to add. All candidates from the Excel file already exist.",
          variant: "destructive",
        });
        setLoadingCandidates(false);
      }
    } else {
      setLoadingCandidates(false);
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

  const allCheckedFilters = allFilters.flatMap((filterGroup, i) =>
    filterGroup.filters
      .map((filter, j) => ({ ...filter, parent: filterGroup.name }))
      .filter(({ ...filter }) => filter.checked)
  );

  const propsForSearchFilters = {
    setSending,
    onSearchChange,
    toggleFilterSelection,
    toggleFilterSelectionChip,
    toggleFilterShow,
    updateFilterShow,
    applyFilters,
    toggleShow,
    allOptions,
    showOptions,
    showFilters,
    atleastOneChecked,
    optionsRef,
    allFilters,
    selectedRound,
    moveToNextRound,
    clearAllColumnFilters,
    thisGroup,
    sendInterview,
    sendInterviewLoading,
    min,
    max,
    setMin,
    setMax,
    movigToNextRound,
  };

  const propsForTable = {
    sending,
    setSearchStr,
    searchStr,
    searchCandidates,
    setFilterCandidates,
    filterCandidates,
    allFilters,
    allChecked,
    atleastOneChecked,
    loadingCandidates,
    setLoadingCandidates,
    selectedRound,
    selectRound,
    selectUnselectAll,
    toggleCandidateSelection,
    showAddCandidate,
    startExcelImport,
    thisGroup,
    roundIndex:
      thisGroup?.rounds?.findIndex((obj) => obj.id === selectedRound?.id) || 0,
    updateCandidateLocal,
    interviewSentIds,
    selectedRoundNumber,
    setSelectedRoundNumber,
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const increaseRound = () => {
    if (thisGroup) {
      dispatch(addRound({ hiringId: thisGroup.id, round: { id: uuidv4() } }));
    }
  };

  useEffect(() => {
    if (
      selectedRound === null &&
      thisGroup &&
      thisGroup.rounds &&
      thisGroup.rounds.length !== 0
    ) {
      setChoosedRound(thisGroup.rounds[0]);
    }
  }, [thisGroup, selectedRound]);

  useEffect(() => {
    const fetchCurrentGroup = async () => {
      const data = await getSingleHiring(params.groupId);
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
        setLoading(false);
      } else {
        setLoading("Not Found");
      }
    };
    if (!thisGroup || !thisGroup?.rounds) fetchCurrentGroup();
  }, [dispatch, params.groupId, thisGroup]);

  useEffect(() => {
    if (thisGroup && (!thisGroup.rounds || thisGroup.rounds.length === 0)) {
      increaseRound();
    }
  }, [thisGroup, increaseRound]);

  if (loading === "Not Found") notFound();

  return (
    <div className="bg-neutral-50 min-h-[calc(100vh-4rem)] flex flex-col items-center relative sm:px-0">
      {(loading || loadingCandidates) && <RippleLoader />}
      {!(addingCandidate && window.innerWidth < 640) && (
        <TopBar
          setSending={setSending}
          moveToNextRound={moveToNextRound}
          sendInterview={sendInterview}
          sendInterviewLoading={sendInterviewLoading}
          setLoading={setLoading}
          setAddingCandidate={setAddingCandidate}
          increaseRound={increaseRound}
          thisGroup={thisGroup}
          selectRound={selectRound}
          selectedRound={selectedRound}
          selectedRoundNumber={selectedRoundNumber}
          setSelectedRoundNumber={setSelectedRoundNumber}
          movigToNextRound={movigToNextRound}
        />
      )}
      {addingCandidate ? (
        <AddCandidate
          cancelAddingCandidate={cancelAddingCandidate}
          addCandidateFunc={addCandidateToData}
        />
      ) : selectedRound && selectedRound.round_type ? (
        <>
          <SearchFilters {...propsForSearchFilters} />
          <Table {...propsForTable} />
        </>
      ) : (
        <CreateSection
          setLoading1={setLoading}
          thisGroup={thisGroup}
          selectedRound={selectedRound}
        />
      )}
      <input
        ref={fileUploadRef}
        type="file"
        className="hidden"
        accept=".xlsx"
        onChange={handleImportFromExcel}
        multiple={false}
      />
    </div>
  );
};

export default Page;
