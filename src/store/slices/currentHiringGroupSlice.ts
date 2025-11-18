import { Candidate, HiringGroup,Role,Round } from "@/lib/interfaces";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { create } from "domain";



const currentHiringGroupSlice = createSlice({
  name: "current",
  initialState:{},
  reducers:{
    setCurrentHiringGroup: (state, action: PayloadAction<HiringGroup>) => {
      return action.payload;
    }
  }
});

export const {
  setCurrentHiringGroup,
} = currentHiringGroupSlice.actions;

export default currentHiringGroupSlice.reducer;
