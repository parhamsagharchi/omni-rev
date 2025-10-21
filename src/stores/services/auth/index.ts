import { createApi } from "@reduxjs/toolkit/query/react";
import { interceptor } from "@/stores/interceptors";
import type { IPayloadLogin, IRespLogin } from "./auth.types";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: interceptor,
  endpoints: (builder) => ({
    login: builder.mutation<IRespLogin, IPayloadLogin>({
      query: (data) => ({
        url: "auth/login",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const { useLoginMutation } = authApi;