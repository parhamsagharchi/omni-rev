import { createApi } from "@reduxjs/toolkit/query/react";
import { interceptor } from "@/stores/interceptors";
import type {
  IRespMarkets,
  IPayloadRespMarkets,
} from "./markets.types";


export const marketsApi = createApi({
  reducerPath: "marketsApi",
  baseQuery: interceptor,
  tagTypes: ["Markets"],
  endpoints: (builder) => ({
    getMarkets: builder.query<IRespMarkets, IPayloadRespMarkets>({
      query: () => ({
        url: "markets",
      }),
      providesTags: [{ type: "Markets", id: "LIST" }],
    }),
  }),
});

export const { useGetMarketsQuery } = marketsApi;