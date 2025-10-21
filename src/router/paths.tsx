import type { IPaths } from "./router.type";

export const Paths: IPaths = {
  notFound: {
    title: "NotFound",
    href: "*",
    endpoint: "*",
  },
  internalError: {
    title: "InternalError",
    href: "500",
    endpoint: "/500",
  },
  unauthorized: {
    title: "Unauthorized",
    href: "401",
    endpoint: "/401",
  },
  login: {
    title: "Login",
    href: "login",
    endpoint: "/login",
  },
  dashboard: {
    title: "Dashboard",
    href: "",
    endpoint: "/",
  },
  contacts: {
    title: "Contacts",
    href: "contacts",
    endpoint: "/contacts",
  },
};
