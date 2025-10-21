import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import { createBrowserRouter, Navigate } from "react-router-dom";

import ErrorComponent from "@/components/errors-boundary/error-component";

import InternalError from "@/pages/errors/internal-error";
import Unauthorized from "@/pages/errors/unauthorized";
import NotFound from "@/pages/errors/not-found";

import { Paths } from "./paths";
import MainLayout from "@/layouts/main-layout";

const Login = lazy(() => import("../pages/login"));
const Contacts = lazy(() => import("../pages/contacts"));
const Dashboard = lazy(() => import("../pages/dashboard"));

const routes: RouteObject[] = [
  {
    path: Paths?.dashboard?.href,
    element: <MainLayout />,
    errorElement: <ErrorComponent />,
    children: [
      {
        index: true,
        element: <Dashboard />,
        errorElement: <ErrorComponent />,
      },
      {
        path: Paths?.contacts?.href,
        element: <Contacts />,
        errorElement: <ErrorComponent />,
      },
      {
        path: Paths?.unauthorized?.href,
        element: <Unauthorized />,
      },
      {
        path: Paths?.internalError?.href,
        element: <InternalError />,
      },
      {
        path: Paths?.notFound?.href,
        element: <NotFound />,
      },
    ],
  },
  {
    path: Paths?.login?.endpoint,
    element: <Login />,
  },
];

export const router = createBrowserRouter(routes);
