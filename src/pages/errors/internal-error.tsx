import { useTranslation } from "react-i18next";

import { Paths } from "@/router/paths";
import { Button } from "antd";

const InternalError = () => {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center text-center px-4">
      <h1 className="text-headline-1 text-high-emphasis py-0 my-0">
        {t("500")}
      </h1>
      <h2 className="text-headline-6 text-high-emphasis py-2 my-2">
        {t("internalError")}
      </h2>
      <Button
        onClick={() => (window.location.href = Paths.dashboard.href)}
        className="border-0"
        type="primary"
      >
        {t("backToRoot")}
      </Button>
    </div>
  );
};

export default InternalError;
