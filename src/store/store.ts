import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
// slices
import otherSlice from "./slices/otherSlice";
import recorderSlice from "./slices/recorderSlice";
import hiringSlice from "./slices/hiringSlice";
import siteSlice from "./slices/siteSlice";
import authSlice from "./slices/authSlice";
import popUpReduce from "./slices/popupSlice"
import assessmentSlice from "./slices/assessmentSlice"
// APIs
import { recorderApi } from "./APIs/recorderApi";

export const store = configureStore({
    reducer: {
      recorderSlice,
      hiringSlice,
      siteSlice,
      authSlice,
      otherSlice,
      popup:popUpReduce,
      [recorderApi.reducerPath]: recorderApi.reducer,
      assessmentSlice
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({}).concat([
        recorderApi.middleware,
      ]),
    },
  );
  
  setupListeners(store.dispatch);

  export type MainState = ReturnType<typeof store.getState>;