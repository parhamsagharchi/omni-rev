import { message } from "antd";
import { useTranslation } from "react-i18next";
import { useLoginMutation } from "@/stores/services/auth";
import useAuth from "@/hooks/use-auth";
import { ILoginFormValues } from "./login.types";
import { IRespLogin } from "@/stores/services/auth/auth.types";

type TUseLoginSubmitReturn = {
    onFinish: (values: ILoginFormValues) => Promise<void>;
    isLoading: boolean;
};

function useLoginSubmit(): TUseLoginSubmitReturn {
    const { t } = useTranslation("login");
    const [login, { isLoading }] = useLoginMutation();
    const { loginUser } = useAuth();

    const onFinish = async (values: ILoginFormValues) => {
        try {
            const resp = await login({
                username: values.username,
                password: values.password,
            }).unwrap();

            const token = (resp as IRespLogin)?.token ?? (resp as any)?.token;

            if (token)
                loginUser(token);
            else
                message.error(t("loginFailed"));

        } catch (err: any) {
            message.error(err?.data?.message || t("loginFailed"));
        }
    };

    return { onFinish, isLoading };
}

export default useLoginSubmit;