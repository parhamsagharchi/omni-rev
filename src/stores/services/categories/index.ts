import { createApi } from "@reduxjs/toolkit/query/react";
import { interceptor } from "@/stores/interceptors";
import type {
  IPayloadRespCategories,
  IRespCategories,
  IPayloadRespCategoriesStats,
  IRespCategoriesStats,
} from "./categories.types";

export const categoriesApi = createApi({
  reducerPath: "categoriesApi",
  baseQuery: interceptor,
  tagTypes: ["Categories"],

  endpoints: (builder) => ({
    getCategories: builder.query<IRespCategories, IPayloadRespCategories>({
      query: () => ({
        url: "categories",
      }),
      providesTags: [{ type: "Categories", id: "LIST" }],
    }),

    getCategoriesStats: builder.query<IRespCategoriesStats, IPayloadRespCategoriesStats>({
      query: () => ({
        url: "categories/stats",
      }),
      providesTags: [{ type: "Categories", id: "Stats" }],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetCategoriesStatsQuery,
} = categoriesApi;