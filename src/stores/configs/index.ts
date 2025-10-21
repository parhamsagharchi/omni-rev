export const initialHeaders = {
  Accept: "application/json",
  "Content-Type": "application/json",
};

export const baseUrl = import.meta.env.DEV
  ? "/api"
  : `${import.meta.env.VITE_API_URL?.replace(/\/+$/, "")}/`;
