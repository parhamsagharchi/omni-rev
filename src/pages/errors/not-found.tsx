import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { Paths } from "@/router/paths";
import { Button } from "antd";

const NotFound = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleOnClick = () => navigate(Paths?.orders?.href);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center text-center px-4">
      <h1 className="text-headline-1 text-high-emphasis py-2 my-2">
        {t("404")}
      </h1>
      <h2 className="text-headline-6 text-high-emphasis py-2 my-2">
        {t("notFound")}
      </h2>
      <Button onClick={handleOnClick} className="border-0" type="primary">
        {t("backToRoot")}
      </Button>
    </div>
  );
};

export default NotFound;
