import { message } from "antd";
import { useTranslation } from "react-i18next";
import { useLoginMutation } from "@/stores/services/auth";
import useAuth from "@/hooks/use-auth";
import { ILoginFormValues } from "./login.types";

type TUseLoginSubmitReturn = {
    onFinish: (values: ILoginFormValues) => Promise<void>;
    isLoading: boolean;
};

export default function useLoginSubmit(): TUseLoginSubmitReturn {
    const { t } = useTranslation("login");
    const [login, { isLoading }] = useLoginMutation();
    const { loginUser } = useAuth();

    const onFinish = async (values: ILoginFormValues) => {
        try {
            const resp = await login({
                username: values.username,
                password: values.password,
            }).unwrap();

            const token = (resp as any)?.token ?? (resp as any)?.access_token;

            if (token) {
                loginUser(token);
            } else {
                message.error(t("loginFailed") || "Login failed");
            }
        } catch (err: any) {
            message.error(err?.data?.message || t("loginFailed") || "Login failed");
        }
    };

    return { onFinish, isLoading };
}
