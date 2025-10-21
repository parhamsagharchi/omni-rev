import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { Paths } from "@/router/paths";
import { Button } from "antd";

const Unauthorized = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleOnClick = () => navigate(Paths?.login?.endpoint);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center text-center px-4">
      <h1 className="text-headline-1 text-high-emphasis py-2 my-2">
        {t("401")}
      </h1>
      <h2 className="text-headline-6 text-high-emphasis py-2 my-2">
        {t("unauthorized")}
      </h2>
      <Button type="primary" onClick={handleOnClick} className="border-0">
        {t("backToLogin")}
      </Button>
    </div>
  );
};

export default Unauthorized;
