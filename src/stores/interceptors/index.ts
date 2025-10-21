// src/stores/interceptors/index.ts
import {
  BaseQueryFn,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query";
import { baseUrl, initialHeaders } from "@/stores/configs";
import { LocalStorage } from "@/enums/storage.enum";
import { Paths } from "@/router/paths";

const baseQuery = fetchBaseQuery({
  baseUrl,
  credentials: "include",
});

export const interceptor: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  try {
    let modifiedArgs: FetchArgs;
    const headers: Record<string, string> = { ...initialHeaders };

    const accessToken = localStorage.getItem(LocalStorage.AccessToken);
    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`;
    }

    if (typeof args === "string") {
      modifiedArgs = { url: args, headers };
    } else {
      modifiedArgs = {
        ...args,
        headers: { ...headers, ...(args.headers || {}) },
      };
    }

    const result = await baseQuery(modifiedArgs, api, extraOptions);

    if (result.error) {
      const status = result.error.status;

      if (status === 401) {
        localStorage.removeItem(LocalStorage.AccessToken);
        window.location.href = Paths.login.endpoint;
      }

      if (status === 403) {
        console.error("Forbidden access detected");
      }
    }

    return result;
  } catch (error) {
    throw error;
  }
};