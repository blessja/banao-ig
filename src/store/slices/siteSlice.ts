import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Round } from "@/lib/interfaces";

// this slice will help to manage all functionality states that can't be used via usestate, not for dataflow

interface siteSliceI {
    selectedRound: Round|null
}

const initialState: siteSliceI = {
    selectedRound:null
}

const siteSlice = createSlice({
  name: "site",
  initialState,
  reducers: {
    updateSelectedRound:(state:siteSliceI,action:PayloadAction<Round|null>)=>{
        state.selectedRound = action.payload;
    }
  },
});

export const { updateSelectedRound } =
  siteSlice.actions;
export default siteSlice.reducer;
