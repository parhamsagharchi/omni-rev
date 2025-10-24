import { Card, Empty, Skeleton } from "antd";
import { useTranslation } from "react-i18next";
import { useDashboardSummary } from "@/pages/dashboard/dashboard.hooks";
import DashboardPie from "../pie";
import DashboardTable from "../table";
import { IDashboardSummary } from "../../dashboard.types";

export default function DashboardSummary({
  data,
  isLoading,
}: IDashboardSummary) {
  const { t } = useTranslation();
  const { pieData, topCustomers, isPieEmpty, isTableEmpty, statsLoading } =
    useDashboardSummary(data);

  const loading = isLoading || statsLoading;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <Card
        title={t("cards.companies")}
        className="rounded-2xl shadow-sm border border-gray-200"
        bodyStyle={{ height: 400 }}
      >
        {loading && (
          <div className="flex justify-center items-center h-[300px]">
            <Skeleton.Avatar active size={150} shape="circle" />
          </div>
        )}

        {!loading && isPieEmpty && <Empty description={t("empty")} />}

        {!loading && !isPieEmpty && (
          <div className="h-[300px] flex justify-center items-center">
            <DashboardPie data={pieData} />
          </div>
        )}
      </Card>

      <Card
        title={t("cards.highValue")}
        className="rounded-2xl shadow-sm border border-gray-200"
      >
        {loading && (
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton.Input key={i} active block />
            ))}
          </div>
        )}

        {!loading && isTableEmpty && <Empty description={t("empty")} />}

        {!loading && !isTableEmpty && <DashboardTable data={topCustomers} />}
      </Card>
    </div>
  );
}
