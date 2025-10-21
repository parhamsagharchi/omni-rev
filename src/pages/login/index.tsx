import { Button, Checkbox, Form, Input, message } from "antd";
import { useId } from "react";
import { useTranslation } from "react-i18next";
import logo from "@/assets/images/logo.png";
import type { ILoginFormValues } from "./login.types";
import { schema } from "./login.schema";
import useLoginSubmit from "./login.hooks";

import "./login.scss";

function Login() {
  const id = useId();
  const { t } = useTranslation();
  const { onFinish, isLoading } = useLoginSubmit();

  const [form] = Form.useForm<ILoginFormValues>();
  const validationSchema = schema();

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="w-full max-w-md p-8">
        <div className="logo">
          <img
            src={logo}
            alt="Logo"
            className="mx-auto h-12"
            data-testid="login-logo"
          />
        </div>

        <Form
          id={id}
          form={form}
          name="login"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          layout="vertical"
          className="flex flex-col gap-6"
          autoComplete="off"
          spellCheck="false"
          autoCapitalize="off"
          noValidate
          data-testid="login-form"
        >
          <Form.Item
            name="username"
            rules={validationSchema.username}
            className="resetFormItem"
          >
            <Input
              placeholder={t("usernamePlaceholder")}
              size="large"
              autoFocus
              data-testid="username-input"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={validationSchema.password}
            className="resetFormItem"
          >
            <Input.Password
              placeholder={t("passwordPlaceholder")}
              size="large"
              data-testid="password-input"
            />
          </Form.Item>

          <Form.Item
            name="remember"
            valuePropName="checked"
            className="resetFormItem"
          >
            <Checkbox className="text-sm" data-testid="remember-me-checkbox">
              {t("rememberMe")}
            </Checkbox>
          </Form.Item>

          <Form.Item className="resetFormItem">
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              className="w-full"
              loading={isLoading}
              data-testid="login-button"
            >
              {t("loginButton")}
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}

export default Login;
