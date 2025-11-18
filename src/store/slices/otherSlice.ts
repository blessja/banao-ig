import { InterviewDetailsData } from "@/services/interface";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface recorderSliceI {
  videoRecorder: null | MediaRecorder;
  audioRecorder: null | MediaRecorder;
  videoStream: null | MediaStream;
  audioStream: null | MediaStream;
  mic: boolean;
  camera: boolean;
  allowRecording: boolean;
  allowQuestionAudio: boolean;
  audioDeviceId: ConstrainDOMString | null;
  videoDeviceId: ConstrainDOMString | null;
  speakerDeviceId: ConstrainDOMString | null;
  audioDeviceName: string | null;
  videoDeviceName: string | null;
  speakerDeviceName: string | null;
  questions: { question: string; questionType: string; audio?: string,question_id: string; }[];
  totalQuestion: number | null;
  presignedUrl: string | null;
  fullScreenDetails ?: {isFullScreen : boolean , count : number} ;
  interviewDetails : InterviewDetailsData | null
  screenSize : {width : number , height : number} | null;
  question_id : string | null
}

const initialState: recorderSliceI = {
  videoRecorder: null,
  audioRecorder: null,
  videoStream: null,
  audioStream: null,
  mic: false,
  camera: false,
  allowRecording: false,
  allowQuestionAudio: true,
  audioDeviceId: null,
  videoDeviceId: null,
  speakerDeviceId: null,
  audioDeviceName: null,
  videoDeviceName: null,
  speakerDeviceName: null,
  presignedUrl: null,
  questions: [],
  totalQuestion: null,
  fullScreenDetails : {isFullScreen : false , count : 0},
  interviewDetails : null,
  screenSize : null,
  question_id : null
};

const otherSlice = createSlice({
  name: "recorder",
  initialState,
  reducers: {
    updateRecorderSlice: (
      state: recorderSliceI,
      action: PayloadAction<Partial<recorderSliceI>>
    ) => {
      return { ...state, ...action.payload };
    },
    resetRecorderSlice: () => {
      return initialState;
    },
    addQuestion: (
      state: recorderSliceI,
      action: PayloadAction<{
        question: string;
        questionType: string;
        audio?: string;
        question_id : string
      }>
    ) => {
      state.questions.push(action.payload);
    },
    updatePresignedUrl: (state: any, action: PayloadAction<string>) => {
      state.presignedUrl = action.payload;
    },
    addTotalQuestions: (
      state: recorderSliceI,
      action: PayloadAction<number>
    ) => {
      state.totalQuestion = action.payload;
    },
    updateFullScreen : (state : recorderSliceI , action : PayloadAction<{isFullScreen : boolean , count : number} >) => {
      state.fullScreenDetails = action.payload
    },
        setInterviewDetails: (
      state: recorderSliceI,
      action: PayloadAction<InterviewDetailsData>
    ) => {
      state.interviewDetails = action.payload;
    },
    updateScreenSize : (state : recorderSliceI , action : PayloadAction<{width : number , height : number}>) => {
      state.screenSize = action.payload
    }
  },
});

export const {
  updateRecorderSlice,
  resetRecorderSlice,
  addQuestion,
  updatePresignedUrl,
  addTotalQuestions,
  updateFullScreen,
  setInterviewDetails,
  updateScreenSize
} = otherSlice.actions;
export default otherSlice.reducer;