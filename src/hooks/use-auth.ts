import { useNavigate } from "react-router-dom";
import { LocalStorage, Storage } from "@/enums/storage.enum";
import { useAppDispatch } from "@/stores/hooks";
import { Paths } from "@/router/paths";
import { setIsAuthenticated as setIsAuthenticatedAction } from "@/stores/slices/persist";
import useStorageAction from "./use-storage-action";

interface IAuth {
  loginUser: (access: string, refresh?: string) => void;
  logoutUser: () => void;
}

function useAuth(): IAuth {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { setItem, removeItem } = useStorageAction(Storage.Local);

  const loginUser = (access: string, _refresh = "undefined") => {
    removeItem(LocalStorage.AccessToken);
    removeItem(LocalStorage.PersistedStore);

    setItem(LocalStorage.AccessToken, access);
    dispatch(setIsAuthenticatedAction(true));
    navigate(Paths.dashboard.endpoint, { replace: true });
  };

  const logoutUser = async () => {
    dispatch(setIsAuthenticatedAction(false));

    removeItem(LocalStorage.AccessToken);
    removeItem(LocalStorage.PersistedStore);

    await navigate(Paths.login.endpoint, { replace: true });
  };

  return { loginUser, logoutUser };
}

export default useAuth;