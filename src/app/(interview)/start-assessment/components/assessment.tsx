"use client";
import AssessmentTopBar from "@/components/Interview/AssessmentTopBar";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/use-toast";
import { assessment_detail, get_assessment_index, get_assessment_question, get_coding_question, skipCodingQuestion, start_assesment, submit_assessment_question } from "@/services/assessment";
import { antiCheatAPI, markTerminated, postCheatingType } from "@/services/interview";
import { CheckedCirlceIcon, RippleLoader } from "@/svg";
import React, { useEffect, useRef, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import AntiCheat from "./Anti-cheat";
import Mcqs from "./mcqs";
import Completed from "./TestCompletion";
import background from "@/assets/background.svg";
import restricted from "@/assets/accessrestricted.svg";
import IDE from "@/components/Video/ideAssessment";
// import IDE from "@/components/Video/Ide"
import VideoPlayer from "@/components/Video/VideoPlayer";
import { evaluate_assessment } from "@/services/assessment";
import { checkRun, checkSubmit, getLanguage, ideSubmit } from "@/services/Ide";
import { MainState } from "@/store/store";
import Image from "next/image";
import { current } from "@reduxjs/toolkit";
import ConfirmationDialog from "@/components/PopUp/ConfirmationDialog";
import { closeDialog, openDialog } from "@/store/slices/popupSlice";
import FullscreenPrompt from "@/components/Video/FullscreenPrompt";
import { AssessmentDetailsData } from "@/services/interface";
import AssessmentFullScreenPrompt from "./AssessmentFullScreenPrompt";
import { updateFullScreen } from "@/store/slices/otherSlice";
import { clearInitialQuestion } from "@/store/slices/assessmentSlice";
import { useRouteSentry } from "@/hooks/useRouteSentry";

interface LanguageOption {
    id: number;
    name: string;
    // Add other properties as needed
}
const Page: React.FC = () => {
    const [activeTab, setActiveTab] = useState("");
    const [responses, setResponses] = useState<{ [key: string]: number[] }>({});
    const [languages, setLanguages] = useState<LanguageOption[]>([]);

    const searchParams =
        typeof window !== "undefined"
            ? new URLSearchParams(window.location.search)
            : new URLSearchParams();
    const [checkedStates, setCheckedStates] = useState<boolean[]>([]);
    const [visibleStates, setVisibleStates] = useState<boolean[]>([]);
    const resetAllOptions = () => {
        const optionsLength = data?.options ? JSON.parse(data.options).length : 0;
        setCheckedStates(new Array(optionsLength).fill(false));
        setVisibleStates(new Array(optionsLength).fill(false));
    };
    const [loading, setLoading] = useState(true);
    const [length, setLength] = useState<number>(1000);
    const [codingLength, setCodingLength] = useState<number>(1000);
    const [token, setToken] = useState(searchParams.get("token") || "");
    const [currentTabIndex, setCurrentTabIndex] = useState(0);
    const [currentQuestionIndexState, setCurrentQuestionIndexState] = useState(1)
    const [currentQuestionId, SetcurrentQuestionId] = useState("0");
    const videoPlayerRef = useRef<HTMLVideoElement>(null);
    const [videoCollapse, setVideoCollapse] = useState(false);
    const [ideStart, setIdestart] = useState(false);
    const selectedOptionRef = useRef<number[] | null>(null)
    const currentQuestionIndex = useRef<number | null>(null);
    const [code, setCode] = useState("");
    const toggleVideoCollapse = () => setVideoCollapse((prev) => !prev);
    const [permanentVideoStream, setPermamnentVideoStream] =
        useState<MediaStream | null>(null);
    const [data, setData] = useState<any>([]);
    const [inputs, setInputs] = useState<any>();
    const [provideInput, setProvideInput] = useState(false);
    const [result, setResult] = useState<any>([]);
    const [fullScreenType, setFullScreenType] = useState<"normal" | "warning" | "close">("normal")

    const [ideQuestions, setIdeQuestions] = useState<any>([]);
    const [waitingForQuestion, setWaitingForQuestion] = useState(false);
    const [codingQuestions, setCodingQuestions] = useState<any>([]);
    const [totalQuestion, setTotalQuestion] = useState<number>(-1)
    const [selectedLanguageIndex, setSelectedLanguageIndex] = useState(0);
    const dialogState = useSelector((state: MainState) => state.popup.dialog);
    const dispatch = useDispatch()
    const dialogTypeRef = useRef<"skip" | "submit">("skip")
    const [eligibleToFetchQuestion, setEligibleToFetchQuestion] = useState(false)
    // Fullscreen state variables
    const [showFullscreenPrompt, setShowFullscreenPrompt] = useState(false);
    const [assessmentDetails, setAssessmentDetails] = useState<AssessmentDetailsData | null>(null)
    const { fullScreenDetails } = useSelector((state: MainState) => state.otherSlice);
    const { captureRouteError } = useRouteSentry('/start-assessment');

    const [codingQuestionsIndex, setCodingQuestionsIndex] = useState(0);
    const { toast } = useToast();
    const { videoDeviceId } = useSelector(
        (state: MainState) => state.recorderSlice
    );
    const globalQuestionState = useSelector((state: MainState) => state.assessmentSlice)
    const fullScreenMode = assessmentDetails?.assessment_settings.full_screen_mode

    const handleFullscreenChange = useCallback(() => {
        const isCurrentlyFullscreen = document.fullscreenElement !== null;

        if (!isCurrentlyFullscreen) {
            const newCount = (fullScreenDetails?.count || 0) + 1;

            // Update Redux state
            dispatch(updateFullScreen({ isFullScreen: false, count: newCount }))

            setShowFullscreenPrompt(true);

            if (newCount >= 2 && assessmentDetails?.assessment_settings.full_screen_mode && activeTab != "completed") {
                postCheatingType(token, "EXIT_FULLSCREEN");
            }
        } else {
            // User is in fullscreen
            dispatch(updateFullScreen({ isFullScreen: true, count: fullScreenDetails?.count || 0 }))
            setShowFullscreenPrompt(false);
        }
    }, [dispatch, fullScreenDetails?.count, token, activeTab]);


    useEffect(() => {
        (async () => {
            const count = fullScreenDetails?.count ?? 0;

            if (count < 1) {
                setFullScreenType("normal");
                return
            }
            if (count === 1) {
                if (assessmentDetails?.assessment_settings.full_screen_action == "close") setFullScreenType("warning");
            } else if (count >= 2 && assessmentDetails?.assessment_settings.full_screen_action == "close" && activeTab != "completed") {
                setFullScreenType("close");
                try {
                    const response = await markTerminated(token)
                    // console.log("terminated", response)
                } catch (error) {
                    captureRouteError(error, {
                        action: "markTerminatedOnFullscreenExit",
                        token: token ? "present" : "missing",
                        fullScreenExitCount: count
                    });
                }
            }
        })()
    }, [fullScreenDetails?.count, assessmentDetails, token, activeTab]);

    useEffect(() => {
        const isInitiallyFullscreen = document.fullscreenElement !== null;
        dispatch(updateFullScreen({ isFullScreen: isInitiallyFullscreen, count: fullScreenDetails?.count || 0 }));
        setShowFullscreenPrompt(!isInitiallyFullscreen);

        document.addEventListener("fullscreenchange", handleFullscreenChange);

        // Cleanup
        return () => {
            document.removeEventListener("fullscreenchange", handleFullscreenChange);
        };
    }, [handleFullscreenChange, dispatch, fullScreenDetails?.count]);

    const requestFullScreen = useCallback(async () => {
        try {
            if (document.documentElement.requestFullscreen) {
                await document.documentElement.requestFullscreen();
            }
        } catch (error) {
            captureRouteError(error, {
                action: "requestFullScreen"
            });
            console.error("Error requesting fullscreen:", error);
        }
    }, []);


    function handleFullScreenClick() {
        if (fullScreenType == "warning" || fullScreenType == "normal") {
            requestFullScreen()
        } else {

            return
        }
    }





    useEffect(() => {
        if (
            typeof window !== "undefined" &&
            videoPlayerRef.current &&
            !permanentVideoStream &&
            videoDeviceId
        ) {
            navigator.mediaDevices
                .getUserMedia({ video: { deviceId: videoDeviceId }, audio: false })
                .then((stream) => {
                    setPermamnentVideoStream(stream);
                    const stopPermaStream = () => {
                        stream.getTracks().forEach((track) => track.stop());
                    };
                    window.addEventListener("remove-perma-stream", stopPermaStream);
                    return () => {
                        window.removeEventListener("remove-perma-stream", stopPermaStream);
                    };
                });
        }
    }, [videoDeviceId, permanentVideoStream]);

    // useEffect(() => {
    // console.log("tab index", currentTabIndex)
    // }, [currentTabIndex])


    // useEffect(() => {
    //     console.log("selected lang", selectedLanguageIndex,)

    // }, [selectedLanguageIndex])

    const getIndex = async () => {
        if (token != "") {
            try {

                const index_response = await get_assessment_index(
                    searchParams.get("token") || ""
                );

                // console.log("index", index_response);

                if (index_response.index != undefined || index_response.index != null) {
                    currentQuestionIndex.current = index_response.index;
                    setCurrentQuestionIndexState(index_response.index)
                    setEligibleToFetchQuestion(true)
                    return true;
                } else if (index_response.assessment_completed && !index_response.coding_round_completed) {
                    const coding_response = await get_coding_question(token);
                    if (coding_response && coding_response?.questions?.length > 0) {
                        setCodingQuestions(coding_response);
                        setIdeQuestions(coding_response.questions)
                        setCodingLength(coding_response.questions.length);
                        setActiveTab("ide");
                        setIdestart(true);
                        setCurrentTabIndex(0);
                        setCode("");
                    }
                    setLoading(false)
                    setWaitingForQuestion(false)
                    return false
                } else if (index_response.assessment_completed && index_response.coding_round_completed) {
                    setActiveTab("completed");
                    setActiveTab("completed");
                    setLoading(false);
                    setWaitingForQuestion(false);
                }
                return false;
            } catch (error) {
                captureRouteError(error, {
                    action: "getIndex",
                    token: token ? "present" : "missing"
                });
                console.error("Error fetching index:", error);
                return false;
            }
        }
        return false;
    };

    useEffect(() => {
        setToken(searchParams.get("token") || "");

        if (globalQuestionState.initialQuestion && !globalQuestionState.isCompleted) {
            currentQuestionIndex.current = globalQuestionState.currentIndex
            setCurrentQuestionIndexState(globalQuestionState.currentIndex)
            setEligibleToFetchQuestion(false)
            setData(globalQuestionState.initialQuestion.question);
            const optionsLength = globalQuestionState.initialQuestion.options ?
                JSON.parse(globalQuestionState.initialQuestion.options).length : 0;
            setCheckedStates(new Array(optionsLength).fill(false));
            setVisibleStates(new Array(optionsLength).fill(false));
            // if (isFirst) setActiveTab("anticheat");
            setActiveTab("mcq")

            setWaitingForQuestion(false);
            setLoading(false);
            dispatch(clearInitialQuestion())
            // return false
        }
        else if (globalQuestionState.initialQuestion && globalQuestionState.isCompleted && !globalQuestionState.isCodingRoundCompleted) {

        }
        else {
            getIndex().then((success) => {
                if (success) {
                    // console.log("value::", success)
                    fetchQuestionWithRetry(true);
                }
            });
        }



        const intervalId = setInterval(() => {
            uploadImageForAntiCheat();
        }, 30000);

        return () => {
            clearInterval(intervalId);
        };
    }, [globalQuestionState]);

    const fetchQuestionWithRetry = async (isFirst?: boolean) => {
        if (currentQuestionIndex.current === null) {
            const indexSuccess = await getIndex();
            if (!indexSuccess) {
                toast({
                    description: "Failed to get assessment index",
                    variant: "destructive",
                });
                setWaitingForQuestion(false);
                setLoading(false);
                return;
            }
        }

        setLoading(true);

        if (!isFirst) {
            resetAllOptions()
        }

        try {
            const question_response = await get_assessment_question(token, currentQuestionIndex.current!);
            const totalQuestions = (assessmentDetails?.question_count || 0) + (assessmentDetails?.custom_question_count || 0);
            if (question_response && question_response.status === "wait") {
                setTimeout(() => fetchQuestionWithRetry(isFirst), 3000);
            } else if (question_response && question_response.question) {
                setData(question_response.question);
                const optionsLength = question_response.question.options ?
                    JSON.parse(question_response.question.options).length : 0;
                setCheckedStates(new Array(optionsLength).fill(false));
                setVisibleStates(new Array(optionsLength).fill(false));
                // if (isFirst) setActiveTab("anticheat");
                setActiveTab("mcq")

                setWaitingForQuestion(false);
                setLoading(false);
            }

            else if (question_response && question_response.status === "error" && currentQuestionIndex.current! >= totalQuestions) {
                setActiveTab("completed");
                setLoading(false);
                return
            }
            else {
                setWaitingForQuestion(false);
                setLoading(false);
                toast({
                    description: (
                        <div className="flex gap-2 items-center">
                            <CheckedCirlceIcon />
                            <p>Failed to fetch question</p>
                        </div>
                    ),
                    variant: "destructive",
                });
            }
        } catch (error) {
            captureRouteError(error, {
                action: "fetchQuestionWithRetry",
                token: token ? "present" : "missing",
                currentQuestionIndex: currentQuestionIndex.current,
                isFirst: isFirst
            });
            console.error("Error fetching question:", error);
            setWaitingForQuestion(false);
            setLoading(false);
            toast({
                description: "An error occurred while fetching the question",
                variant: "destructive",
            });
        }
    };
    // const startTheAssessment = async () => {
    //     try {
    //         const response = await start_assesment(token)
    //         if (response.status == "success") {
    //             return true
    //         } else {
    //             return false
    //         }
    //     } catch (error) {
    //         captureRouteError(error, {
    //             action: "startTheAssessment",
    //             token: token ? "present" : "missing"
    //         });
    //         console.error(error)
    //     }
    // }

    useEffect(() => {
        const fetchQuestion = async () => {
            setWaitingForQuestion(true);
            fetchQuestionWithRetry(true);
        };

        // Only fetch question if token is available and we haven't already loaded questions

        if (token && !data.length && !waitingForQuestion && eligibleToFetchQuestion) {
            fetchQuestion();
        }
    }, [token, eligibleToFetchQuestion]);

    const captureImage = (video: HTMLVideoElement) => {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const context = canvas.getContext("2d");
        context?.drawImage(video, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL("image/jpeg");
    };

    const uploadImageForAntiCheat = async () => {
        if (videoPlayerRef.current) {
            try {
                const dataUrl = captureImage(videoPlayerRef.current!);
                const dataUrlToBase64 = (dataUrl: string) => {
                    return dataUrl.split(",")[1];
                };
                const base64Image = dataUrlToBase64(dataUrl);
                const resp = await antiCheatAPI(token, base64Image);
                if (resp.message && resp.message === "NO_CHEATING") {
                    return;
                } else if (resp.message) {
                    toast({ variant: "destructive", description: resp.message });
                }
            } catch (error) {
                captureRouteError(error, {
                    action: "uploadImageForAntiCheat",
                    token: token ? "present" : "missing"
                });
            }
        }
    };

    const handleTabResponseChange = (
        st: any,
        response: any,
        indexVal: string
    ) => {
        setResponses((prevResponses) => {
            const newResponses = { ...prevResponses };
            newResponses[currentQuestionIndex.current!] = response;
            return newResponses;
        });
        const trueIndexes: number[] = [];

        response.forEach((val: boolean, idx: number) => {
            if (val) {
                trueIndexes.push(idx);
            }
        });
        selectedOptionRef.current = trueIndexes
        // console.log(response)
    };

    const convertResponse = (response: { [key: string]: number[] }) => {
        const converted: { [key: string]: number[] } = {};

        Object.entries(response).forEach(([key, values]) => {
            converted[key] = values
                .map((val, idx) => (val ? idx + 1 : null))
                .filter((val): val is number => val !== null);
        });

        return { candidate_response: converted };
    };

    const checkCodeSubmit = async (tokens: []) => {
        let checkInterval: any;
        try {
            checkInterval = setInterval(async () => {
                let ques: any = codingQuestions?.questions?.[currentTabIndex];
                let body = {
                    submission_tokens: tokens,
                    question_id: ques?.id,
                };
                const checkData = await checkSubmit(body, token);

                if (checkData.message) {
                    if (checkData.coding_details.status === "pass") {
                        if (currentTabIndex + 1 === codingLength) {
                            setActiveTab("completed");
                        } else {
                            setCurrentTabIndex(currentTabIndex + 1);
                            setCode(""); // Reset code for next question
                        }
                    } else if (checkData.coding_details.status === "fail") {
                        setResult(checkData);
                        // Keep the result to show failure, but don't proceed
                    }
                }
                clearInterval(checkInterval);
            }, 3000);
        } catch (error) {
            captureRouteError(error, {
                action: "checkCodeSubmit",
                token: token ? "present" : "missing",
                currentTabIndex: currentTabIndex
            });
            setLoading(false);
            clearInterval(checkInterval);
            console.error("Error checking the submit status:", error);
        }
    };


    function textToBase64(text: string) {
        return btoa(encodeURIComponent(text).replace(/%([0-9A-F]{2})/g, (match, p1) => {
            return String.fromCharCode(parseInt(p1, 16));
        }));
    }

    const checkCodeRun: any = async (submission_token: string, testcase: any) => {
        let body = {
            submission_tokens: submission_token,
            testcases: testcase,
        };

        return new Promise((resolve, reject) => {
            const checkInterval = setInterval(async () => {
                const checkData = await checkRun(body);
                console.warn("bodyy", body);
                if (checkData?.coding_details) {
                    clearInterval(checkInterval);
                    resolve(checkData.coding_details);
                }
            }, 1000);
        });
    };

    useEffect(() => {
        const fetchLanguages = async () => {
            if (token) {
                try {
                    const response = await getLanguage(token);
                    // console.log("languages", response);
                    if (response.languages) {
                        setLanguages(response.languages);
                    }
                } catch (error) {
                    captureRouteError(error, {
                        action: "fetchLanguages",
                        token: token ? "present" : "missing"
                    });
                    console.error("Error fetching languages:", error);
                }
            }
        };

        fetchLanguages();
    }, [token]);

    useEffect(() => {
        if (token) {
            (async () => {
                try {
                    const response = await assessment_detail(token)
                    // console.log("res::", response)
                    if (response)
                        setAssessmentDetails(response.data)
                } catch (error) {
                    captureRouteError(error, {
                        action: "fetchAssessmentDetails",
                        token: token ? "present" : "missing"
                    });
                    console.error("error getting assessment details")
                }
            })()
        }
    }, [token])

    const handleCodeSubmit = async (currentQuestion: any) => {
        setLoading(true);
        try {
            const base64Code = textToBase64(code);
            let inputStr = "";
            const input = currentQuestion?.testcase.forEach(
                (ele: any) => (inputStr = inputStr + "\n" + ele.input)
            );
            const inputBase64 = textToBase64(input);
            let body = {
                code: base64Code,
                language_id: languages[selectedLanguageIndex].id,
                question_id: currentQuestion.id,
            };
            const data = await ideSubmit(body, token);

            if (data.statuscode === 200) {
                let tokens = data && data.body ? JSON.parse(data.body) : [];
                await checkCodeSubmit(tokens.submission_tokens);
            } else {
                console.error("Submission failed");
                toast({
                    description: "Code submission failed",
                    variant: "destructive",
                });
            }
        } catch (error) {
            captureRouteError(error, {
                action: "handleCodeSubmit",
                token: token ? "present" : "missing",
                questionId: currentQuestion?.id,
                languageId: languages[selectedLanguageIndex]?.id
            });
            setLoading(false);
            console.error("Error submitting code:", error);
            toast({
                description: "Error submitting code",
                variant: "destructive",
            });
        } finally {
            // Note: Don't set loading to false here, let checkCodeSubmit handle it
        }
    };
    const isOptionSelected = () => {
        if (selectedOptionRef.current && selectedOptionRef.current?.length > 0) {
            return true
        } else {
            return false
        }
    };

    const startTest = () => {
        // console.log("from here", data);
        if (ideQuestions != null && ideQuestions != undefined && ideQuestions.length > 0) {
            setActiveTab("ide")
            return
        }
        if (data.question) {
            setActiveTab("mcq")
            return
        }
    };

    const onSkip = async () => {
        try {
            let skipbody = {
                question_id: ideQuestions[codingQuestionsIndex]?.id,
                code: textToBase64(code)
            };
            const skipcall = await skipCodingQuestion(token, skipbody);

            if (codingQuestionsIndex + 1 === codingLength) {
                setActiveTab("completed");
            } else {
                setCurrentTabIndex(currentTabIndex + 1);
                setCodingQuestionsIndex((prev) => prev + 1);
                setCode(""); // Reset code for next question
            }
        } catch (error) {
            captureRouteError(error, {
                action: "onSkip",
                token: token ? "present" : "missing",
                questionId: ideQuestions[codingQuestionsIndex]?.id
            });
            console.error("Error skipping question:", error);
            toast({
                description: "Error skipping question",
                variant: "destructive",
            });
        }
    };

    const onNext = async () => {
        if (!isOptionSelected() && activeTab !== "anticheat") {
            toast({
                description: (
                    <div className="flex gap-2 items-center">
                        <CheckedCirlceIcon />
                        <p>No options selected</p>
                    </div>
                ),
                variant: "destructive",
            });
            return;
        }

        // setLoading(true);

        if (activeTab === "ide") {
            try {
                await handleCodeSubmit(
                    codingQuestions?.questions?.[currentTabIndex]
                );
            } catch (error) {
                captureRouteError(error, {
                    action: "onNext_handleCodeSubmit",
                    token: token ? "present" : "missing",
                    currentTabIndex
                });
                console.error("Error handling code submit:", error);
                toast({
                    description: "Error submitting code",
                    variant: "destructive",
                });
            }
            setLoading(false);
            return;
        }

        if (activeTab === "mcq") {
            try {
                if ((currentQuestionIndex.current !== null) && selectedOptionRef.current) {
                    // Store current question data for submission
                    const currentIndex = currentQuestionIndex.current;
                    const currentAnswer = selectedOptionRef.current.map((item) => item + 1);

                    // Check if this is the last question
                    const totalQuestions = (assessmentDetails?.question_count || 0) + (assessmentDetails?.custom_question_count || 0);
                    const isLastQuestion = totalQuestions && (currentIndex + 1) >= totalQuestions;

                    if (isLastQuestion) {
                        // For the last question, submit and then decide what to do next
                        setLoading(true);

                        // Submit the final question
                        const response = await submit_assessment_question(token, {
                            index: currentIndex,
                            answer: currentAnswer
                        });

                        // Check if there are coding questions to show
                        try {
                            const coding_response = await get_coding_question(token);
                            console.log("coding question", coding_response);

                            if (coding_response && coding_response?.questions?.length > 0) {
                                setCodingQuestions(coding_response);
                                setIdeQuestions(coding_response.questions)
                                setCodingLength(coding_response.questions.length);
                                setActiveTab("ide");
                                setIdestart(true);
                                setCurrentTabIndex(0);
                                setCode("");
                            } else {
                                // No coding questions, show test completion
                                setActiveTab("completed");
                            }
                        } catch (error) {
                            console.error("Error fetching coding questions:", error);
                            // If error in fetching coding questions, show test completion
                            setActiveTab("completed");
                        }

                        setLoading(false);
                        selectedOptionRef.current = null;
                    } else {
                        // Not the last question, continue with async submission
                        // Immediately move to next question without waiting for submission
                        currentQuestionIndex.current = currentQuestionIndex.current + 1;
                        setCurrentQuestionIndexState(prev => prev + 1);
                        selectedOptionRef.current = null;

                        // Start fetching next question immediately
                        const fetchNextQuestionPromise = fetchQuestionWithRetry(false);

                        // Submit current question asynchronously
                        const submitCurrentQuestionPromise = submit_assessment_question(token, {
                            index: currentIndex,
                            answer: currentAnswer
                        }).then(async (response) => {
                            // Handle any unexpected completion signals from API
                            if (response.is_completed === true) {
                                try {
                                    const coding_response = await get_coding_question(token);
                                    console.log("coding question", coding_response);

                                    if (coding_response && coding_response?.questions?.length > 0) {
                                        setCodingQuestions(coding_response);
                                        setIdeQuestions(coding_response.questions)
                                        setCodingLength(coding_response.questions.length);
                                        setActiveTab("ide");
                                        setIdestart(true);
                                        setCurrentTabIndex(0);
                                        setCode("");
                                    } else {
                                        setActiveTab("completed");
                                    }
                                } catch (error) {
                                    console.error("Error fetching coding questions:", error);
                                    setActiveTab("completed");
                                }
                            }
                            return response;
                        }).catch((error) => {
                            captureRouteError(error, {
                                action: "onNext_mcqSubmit_async",
                                token: token ? "present" : "missing",
                                currentQuestionIndex: currentIndex,
                                selectedOption: currentAnswer
                            });
                            console.error("Error submitting answer asynchronously:", error);
                            // Don't show toast for async submission errors to avoid disrupting user flow
                        });

                        // Wait for next question to load (for UI feedback)
                        await fetchNextQuestionPromise;
                    }
                }
                else {
                    throw new Error("Error Submitting the Answer");
                }
            } catch (error) {
                captureRouteError(error, {
                    action: "onNext_mcqSubmit",
                    token: token ? "present" : "missing",
                    currentQuestionIndex: currentQuestionIndex.current,
                    selectedOption: selectedOptionRef.current
                });
                toast({
                    "variant": "destructive",
                    "description": "Error while Submitting the Answer"
                });
                setLoading(false);
            }
        } else if (activeTab === "anticheat") {
            setLoading(false);
            // console.log("anticheat statement", isOptionSelected(), selectedOptionRef.current);
            startTest();
        }
    };

    useEffect(() => {
        document.title = "InterviewGod - Assessment";

        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) {
            ogTitle.setAttribute("content", "InterviewGod - Assessment");
        } else {
            const meta = document.createElement("meta");
            meta.setAttribute("property", "og:title");
            meta.content = "InterviewGod - Assessment";
            document.head.appendChild(meta);
        }
    }, []);

    // useEffect(() => {
    //     console.log("submission_token, testcases", inputs);
    // }, [inputs]);


    useEffect(() => {
        if (token) {
            (async () => {
                const response = await assessment_detail(token);
                if (!response) {
                    return
                }
                setTotalQuestion(response?.data.question_count)
            })()
        }
    }, [token])

    const handleCancel = () => {
        dispatch(closeDialog());
    };

    const handleConfirm = () => {
        if (dialogTypeRef.current == "skip") {
            onSkip()
        }

        if (dialogTypeRef.current == "submit") {
            setCodingQuestionsIndex((prev) => prev + 1);
            setCode("")
        }
        dispatch(closeDialog());
    };

    const onSkipRequest = () => {
        dispatch(openDialog({
            title: "Are you sure you want to skip this question?",
            description: "Skipping a question will mark it as incomplete. You can revisit it later, but this may impact your overall assessment.",
            cancelButtonText: "Cancel",
            confirmButtonText: "Skip Anyway",
            dialogVariant: "skip"
        }));
    }


    return (
        // assessment
        <>
            <div className="block lg:hidden min-w-[1100px]">
                <div className=" fixed inset-0 flex justify-center items-center">
                    <div className="relative w-full border flex flex-col justify-center pt-8">
                        <Image
                            src={background}
                            alt="Background Image"
                            className="w-full object-cover z-0"
                        />
                        <div className="absolute inset-0 flex flex-col justify-center items-center z-10">
                            <h2 className="text-blue-500 text-2xl font-helvetica-neue mt-14">
                                Access Restricted!
                            </h2>
                            <Image
                                src={restricted}
                                alt="Restriction Image"
                                className="mt-14 mb-14"
                            />
                            <p className="text-center font-helvetica-neue ps-4 pe-4 pt-4">
                                This interview can only be completed in a laptop .
                            </p>
                            <p className="text-center font-helvetica-neue ps-4 pe-4">
                                {" "}
                                Please switch to laptop to continue.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hidden lg:block">
                <div className={`${activeTab === "anticheat" ? "" : "bg-neutral-50"} min-h-screen`}>
                    <AssessmentTopBar
                        showSkip={activeTab !== "completed" && activeTab === "ide" && (!fullScreenMode || !showFullscreenPrompt)}
                        showNext={!fullScreenMode || !showFullscreenPrompt}
                        onNext={() => {
                            setProvideInput((e) => !e);
                            onNext();
                        }}
                        onSkip={onSkipRequest}
                        currentTab={activeTab}
                        activeTab={activeTab}
                        loading={loading}
                    />
                    <div className="relative">
                        {loading || waitingForQuestion ? (
                            <div className="flex flex-col justify-center items-center" style={{ minHeight: 'calc(100vh - 6rem)' }}>
                                <RippleLoader />
                                <p className="mt-4 text-gray-600 font-medium">
                                    {loading ? "Loading..." : waitingForQuestion ? "Loading question..." : ""}
                                </p>
                            </div>
                        ) : (
                            <>
                                {fullScreenMode ? (
                                    <>
                                        {!showFullscreenPrompt && (
                                            <Tabs
                                                value={activeTab}
                                                onValueChange={(value) => setActiveTab(value)}
                                                className={`${activeTab === "ide" || activeTab == "completed" ? "w-full" : "w-[400px]"}`}
                                            >
                                                <TabsContent value="completed">
                                                    <Completed
                                                    // data_to_send={convertResponse(responses)}
                                                    // token={token}
                                                    />
                                                </TabsContent>

                                                <TabsContent value="anticheat">
                                                    <AntiCheat
                                                        name={searchParams.get("name") || ""}
                                                        token={token}
                                                        startTest={startTest}
                                                    />
                                                </TabsContent>
                                                <TabsContent value="mcq">
                                                    <Mcqs
                                                        onResponseChange={(response, ind) =>
                                                            handleTabResponseChange("mcq", response, ind)
                                                        }
                                                        data={data}
                                                        indexVal={currentQuestionId}
                                                        checkedStates={checkedStates}
                                                        visibleStates={visibleStates}
                                                        setCheckedStates={setCheckedStates}
                                                        setVisibleStates={setVisibleStates}
                                                        totalQuestion={totalQuestion}
                                                        currentQuestionIndex={currentQuestionIndexState}
                                                        assessmentDetails={assessmentDetails}
                                                    />
                                                </TabsContent>

                                                <TabsContent value="ide">
                                                    <IDE
                                                        // question={codingQuestions?.questions?.[currentTabIndex]}
                                                        questions={ideQuestions}
                                                        code={code}
                                                        setCode={setCode}
                                                        // provideInput={provideInput}
                                                        // inputResult={result}
                                                        interviewToken={token}
                                                        setActiveTab={setActiveTab}
                                                        // selectedLanguageIndex={selectedLanguageIndex}
                                                        // setSelectedLanguageIndex={setSelectedLanguageIndex}
                                                        codingQuestionsIndex={codingQuestionsIndex}
                                                        setCodingQuestionsIndex={setCodingQuestionsIndex}
                                                        assessmentDetails={assessmentDetails}

                                                    />
                                                    {dialogState.config && (
                                                        <ConfirmationDialog
                                                            title={dialogState.config.title}
                                                            description={dialogState.config.description}
                                                            cancelButtonText={dialogState.config.cancelButtonText}
                                                            confirmButtonText={dialogState.config.confirmButtonText}
                                                            onCancel={handleCancel}
                                                            onConfirm={handleConfirm}
                                                            isOpen={dialogState.isOpen}
                                                            dialogType={dialogTypeRef}
                                                        />
                                                    )}
                                                </TabsContent>
                                                {/* <TabsContent value="completed">
                                                    <Completed
                                                    // data_to_send={convertResponse(responses)}
                                                    // token={token}
                                                    />
                                                </TabsContent> */}
                                            </Tabs>
                                        )}
                                        {showFullscreenPrompt && (
                                            <div className="fixed inset-0 flex items-center justify-center bg-white w-full h-full">
                                                <AssessmentFullScreenPrompt
                                                    requestFullScreen={handleFullScreenClick}
                                                    onClose={() => { }}
                                                    type={fullScreenType}
                                                    isExiting={false}
                                                />
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <Tabs
                                        value={activeTab}
                                        onValueChange={(value) => setActiveTab(value)}
                                        className={`${activeTab === "ide" || activeTab == "completed" ? "w-full" : "w-[400px]"}`}
                                    >
                                        <TabsContent value="completed">
                                            <Completed
                                            // data_to_send={convertResponse(responses)}
                                            // token={token}
                                            />
                                        </TabsContent>

                                        <TabsContent value="anticheat">
                                            <AntiCheat
                                                name={searchParams.get("name") || ""}
                                                token={token}
                                                startTest={startTest}
                                            />
                                        </TabsContent>
                                        <TabsContent value="mcq">
                                            <Mcqs
                                                onResponseChange={(response, ind) =>
                                                    handleTabResponseChange("mcq", response, ind)
                                                }
                                                data={data}
                                                indexVal={currentQuestionId}
                                                checkedStates={checkedStates}
                                                visibleStates={visibleStates}
                                                setCheckedStates={setCheckedStates}
                                                setVisibleStates={setVisibleStates}
                                                totalQuestion={totalQuestion}
                                                currentQuestionIndex={currentQuestionIndexState}
                                                assessmentDetails={assessmentDetails}
                                            />
                                        </TabsContent>

                                        <TabsContent value="ide">
                                            <IDE
                                                // question={codingQuestions?.questions?.[currentTabIndex]}
                                                questions={ideQuestions}
                                                code={code}
                                                setCode={setCode}
                                                // provideInput={provideInput}
                                                // inputResult={result}
                                                interviewToken={token}
                                                setActiveTab={setActiveTab}
                                                // selectedLanguageIndex={selectedLanguageIndex}
                                                // setSelectedLanguageIndex={setSelectedLanguageIndex}
                                                codingQuestionsIndex={codingQuestionsIndex}
                                                setCodingQuestionsIndex={setCodingQuestionsIndex}
                                                assessmentDetails={assessmentDetails}

                                            />
                                            {dialogState.config && (
                                                <ConfirmationDialog
                                                    title={dialogState.config.title}
                                                    description={dialogState.config.description}
                                                    cancelButtonText={dialogState.config.cancelButtonText}
                                                    confirmButtonText={dialogState.config.confirmButtonText}
                                                    onCancel={handleCancel}
                                                    onConfirm={handleConfirm}
                                                    isOpen={dialogState.isOpen}
                                                    dialogType={dialogTypeRef}
                                                />
                                            )}
                                        </TabsContent>
                                        {/* <TabsContent value="completed">
                                            <Completed
                                                // data_to_send={convertResponse(responses)}
                                                // token={token}
                                            />
                                        </TabsContent> */}
                                    </Tabs>
                                )}
                            </>
                        )}
                    </div>
                </div>
                {activeTab !== "anticheat" && (
                    <VideoPlayer videoDeviceId={videoDeviceId} token={token} activeTab={activeTab} assessmentDetails={assessmentDetails} />
                )}
            </div>
        </>
    );
};

export default Page;