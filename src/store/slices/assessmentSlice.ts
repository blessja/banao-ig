import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Define a basic interface for your question data
interface Question {
  topic_name: string; 
  type: string;       // From your response
  question: string;   // This is the JSON string for the question body
  options: string;    // This is the JSON string for the options
  difficulty: number; // From your response
  [key: string]: any; // Allows for other potential properties
}

// Payload for when data is successfully fetched
interface InitialDataPayload {
  question: Question | null;
  index: number;
  isCompleted: boolean;
  isCodingRoundCompleted: boolean;
}

interface AssessmentState {
  initialQuestion: Question | null;
  currentIndex: number;
  isCompleted: boolean;
  isCodingRoundCompleted: boolean;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: AssessmentState = {
  initialQuestion: null,
  currentIndex: 0,
  isCompleted: false,
  isCodingRoundCompleted: false,
  status: 'idle',
};

const assessmentSlice = createSlice({
  name: 'assessment',
  initialState,
  reducers: {
    // Action to indicate fetching has started
    setInitialDataLoading: (state) => {
      state.status = 'loading';
    },
    // Action to store successfully fetched data
    setInitialDataSuccess: (state, action: PayloadAction<InitialDataPayload>) => {
      state.initialQuestion = action.payload.question;
      state.currentIndex = action.payload.index;
      state.isCompleted = action.payload.isCompleted;
      state.isCodingRoundCompleted = action.payload.isCodingRoundCompleted;
      state.status = 'succeeded';
    },
    // Action to handle fetch failure
    setInitialDataFailed: (state) => {
      state.status = 'failed';
    },
    // Action to clear the data once it's been used by the assessment component
    clearInitialQuestion: (state) => {
      state.initialQuestion = null;
      // Keep other state like isCompleted, but reset status for potential re-fetches
      state.status = 'idle'; 
    },
  },
});

export const {
  setInitialDataLoading,
  setInitialDataSuccess,
  setInitialDataFailed,
  clearInitialQuestion,
} = assessmentSlice.actions;

export default assessmentSlice.reducer;