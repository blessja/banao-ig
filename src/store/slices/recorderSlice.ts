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
  questions: {question:string,questionType:string}[];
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
  questions:[]
};

const recorderSlice = createSlice({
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
      action: PayloadAction<{question:string,questionType:string}>
    ) => {
      state.questions.push(action.payload);
    }
  },
});

export const { updateRecorderSlice, resetRecorderSlice, addQuestion } =
  recorderSlice.actions;
export default recorderSlice.reducer;
