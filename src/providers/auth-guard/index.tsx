import { Suspense, useEffect } from "react";
import type { PropsWithChildren } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { Paths } from "@/router/paths";
import { publicRoutes } from "@/router/router.constant";
import useAuth from "@/hooks/use-auth";
import useStorageAction from "@/hooks/use-storage-action";
import { LocalStorage, Storage } from "@/enums/storage.enum";
import { useAppStore } from "@/store";
import { selectIsAuthenticated } from "@/store/reducers/persisted";
import { Spinner } from "@/components/spinner";

export function AuthGuardProvider({ children }: PropsWithChildren) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isAuthenticated = useAppStore(selectIsAuthenticated);
  const { getItem: getItemLocalStorage } = useStorageAction(Storage.Local);
  const hasToken = !!getItemLocalStorage(LocalStorage.AccessToken);
  const { logoutUser } = useAuth();

  useEffect(() => {
    const handleStorageChange = () => {
      if (import.meta.env.VITE_SENSITIVE_STORAGE_PROTECTION) {
        logoutUser();
      }
    };
    // Listen for localStorage changes
    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  useEffect(() => {
    // Prevent redirect if already on the login or register page when unauthenticated
    if (!isAuthenticated && !publicRoutes?.has(pathname)) {
      if (hasToken) {
        navigate(Paths?.unauthorized?.href);
      } else {
        navigate(Paths?.login?.endpoint, { replace: true });
      }
    }

    // Redirect authenticated users away from login or register pages
    if (isAuthenticated && publicRoutes?.has(pathname)) {
      navigate(Paths?.home?.href);
    }
  }, [isAuthenticated, pathname, navigate]);

  return <>{children}</>;
}
