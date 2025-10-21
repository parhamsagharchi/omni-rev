import { Card, Empty } from "antd";
import { useTranslation } from "react-i18next";
import { useDashboardSummary } from "@/pages/dashboard/dashboard.hooks";
import DashboardPie from "../pie";
import DashboardTable from "../table";
import { IDashboardSummary } from "../../dashboard.types";

export default function DashboardSummary({ data, loading }: IDashboardSummary) {
  const { t } = useTranslation();
  const { pieData, topCustomers, isEmpty } = useDashboardSummary(data);

  if (isEmpty) {
    return (
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <Card title={t("cards.companies")} className="rounded-2xl shadow-sm">
          <Empty description={t("empty")} />
        </Card>
        <Card title={t("cards.highValue")} className="rounded-2xl shadow-sm">
          <Empty description={t("empty")} />
        </Card>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <Card
        title={t("cards.companies")}
        className="rounded-2xl shadow-sm"
        bodyStyle={{ height: 400 }}
      >
        <div className="h-[300px] flex justify-center items-center">
          <DashboardPie data={pieData} />
        </div>
      </Card>

      <Card title={t("cards.highValue")} className="rounded-2xl shadow-sm">
        <DashboardTable data={topCustomers} />
      </Card>
    </div>
  );
}
