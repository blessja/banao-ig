import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const recorderApi = createApi({
  reducerPath: "recorderApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_BASE_URL + "api/v1/recorder/",
    credentials: "include",
    mode: "cors",
    prepareHeaders: (headers, { getState }) => {
      //   const bearertoken = getState()?.authReducer?.jwt;
      //   If we have a bearertoken set in state, let's assume that we should be passing it.
      //   if (bearertoken) {
      //     headers.set('Authorization', `${bearertoken}`);
      //   }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    sendVideoChunks: builder.mutation({
      query: ({ id, videoChunk }: { id: string; videoChunk: BinaryType }) => ({
        url: `${id}`,
        method: "POST",
        body: videoChunk,
      }),
    }),
  }),
});

export const {useSendVideoChunksMutation} = recorderApi;
