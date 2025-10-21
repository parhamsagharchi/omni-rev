import { Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useTranslation } from "react-i18next";
import { TDashboardTable, TRow } from "../../dashboard.types";
import { currency } from "../../dashboard.utils";

export default function DashboardTable({ data }: TDashboardTable) {
  const { t } = useTranslation();

  const columns: ColumnsType<TRow> = [
    {
      title: t("table.name"),
      dataIndex: "name",
      key: "name",
      className: "text-[14px] font-medium",
    },
    {
      title: t("table.sales"),
      dataIndex: "sales",
      key: "sales",
      align: "right",
      render: (v: number) => (
        <span className="font-semibold">{currency(v)}</span>
      ),
    },
  ];

  return (
    <Table
      rowKey="key"
      columns={columns}
      dataSource={data}
      pagination={false}
      size="small"
      className="mt-2"
    />
  );
}
