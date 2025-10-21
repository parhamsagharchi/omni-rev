// import { createApi } from "@reduxjs/toolkit/query/react";
// import { interceptor } from "@/stores/interceptors";
// import { IPayloadLogin, IRespLogin } from "./auth.types";
// import { LocalStorage } from "@/enums/storage.enum";

// export const authApi = createApi({
//   reducerPath: "authApi",
//   baseQuery: interceptor,
//   endpoints: (builder) => ({
//     login: builder.mutation<IRespLogin, IPayloadLogin>({
//       query(data) {
//         return {
//           url: "auth/login",
//           method: "POST",
//           body: data,
//         };
//       },
//       async onQueryStarted(args, { dispatch, queryFulfilled }) {
//         try {
//           const response = (await queryFulfilled).data as IRespLogin;
//           if (response?.token)
//             localStorage.setItem(LocalStorage.AccessToken, response?.token);
//           else localStorage.removeItem(LocalStorage.AccessToken);
//         } catch (error) {
//           console.error("Error in onQueryStarted:", error);
//         }
//       },
//     }),
//   }),
// });

// export const { useLoginMutation } = authApi;


// stores/services/auth/index.ts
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