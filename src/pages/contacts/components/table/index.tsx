import { useMemo, useState } from "react";
import { Table } from "antd";
import type { ColumnsType, TableProps } from "antd/es/table";
import {
  EContactSortBy,
  EContactSortOrder,
} from "@/stores/services/contacts/contacts.enum";
import clsx from "clsx";
import { TContactsTable, TRow } from "../../contacts.types";
import { currency, fmtDate } from "../../contacts.utils";
import ContactDrawer from "../drawer";

export default function ContactsTable({ ctrl }: TContactsTable) {
  const {
    rows,
    loading,
    total,
    state: { page, perPage, sortBy, sortOrder },
    changePage,
    setSort,
  } = ctrl;

  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleRowOpen = (id: string) => {
    setSelectedId(id);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    // small delay to avoid flicker if reopening fast
    setTimeout(() => setSelectedId(null), 200);
  };

  const columns: ColumnsType<TRow> = useMemo(
    () => [
      {
        title: "NAME",
        dataIndex: "first_name",
        key: "name",
        ellipsis: true,
        render: (_: any, r) => (
          <span className="font-medium">
            {`${r.first_name} ${r.last_name}`.trim() || r.email}
          </span>
        ),
      },
      {
        title: "STATUS",
        dataIndex: "status",
        key: "status",
        width: 140,
        render: (_: any, r) => (
          <span
            className={clsx(
              "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs",
              r.status === "customer" &&
                "bg-green-50 text-green-700 border-green-200",
              r.status === "potential" &&
                "bg-amber-50 text-amber-700 border-amber-200",
              r.status === "lapsed" &&
                "bg-gray-50 text-gray-600 border-gray-200"
            )}
          >
            {r.status[0].toUpperCase() + r.status.slice(1)}
          </span>
        ),
      },
      {
        title: "SOURCE",
        dataIndex: "source",
        key: "source",
        width: 110,
      },
      {
        title: "ORDER COUNT",
        dataIndex: "order_count",
        key: "order_count",
        width: 130,
        align: "right",
      },
      {
        title: "TOTAL ORDER VALUE",
        dataIndex: "total_order_amount",
        key: "total_order_amount",
        width: 180,
        align: "right",
        sorter: true,
        sortOrder:
          sortBy === EContactSortBy.TotalOrderAmount
            ? sortOrder === EContactSortOrder.Asc
              ? "ascend"
              : "descend"
            : null,
        render: (v: number) => (
          <span className="font-medium">{currency(v)}</span>
        ),
      },
      {
        title: "CREATED AT",
        dataIndex: "created_at",
        key: "created_at",
        width: 180,
        sorter: true,
        sortOrder:
          sortBy === EContactSortBy.CreatedAt
            ? sortOrder === EContactSortOrder.Asc
              ? "ascend"
              : "descend"
            : null,
        render: (v: string) => fmtDate(v),
      },
    ],
    [sortBy, sortOrder]
  );

  const onChange: TableProps<TRow>["onChange"] = (_p, _f, sorter) => {
    const s = Array.isArray(sorter) ? sorter[0] : sorter;
    if (!s || !s.field) return;
    const field = s.field as "created_at" | "total_order_amount";
    const order = (s.order as "ascend" | "descend" | null) ?? null;
    setSort(field, order);
  };

  return (
    <>
      <div
        className="rounded-2xl bg-white p-0 shadow-sm"
        key={JSON.stringify(page)}
      >
        <Table<TRow>
          rowKey="id"
          columns={columns}
          dataSource={rows}
          loading={loading}
          onChange={onChange}
          pagination={{
            current: page,
            pageSize: perPage,
            total,
            showSizeChanger: true,
            pageSizeOptions: [10, 20, 50, 100],
            onChange: changePage,
            showTotal: (t, [s, e]) => `${s}-${e} of ${t}`,
          }}
          rowClassName="hover:bg-gray-50 cursor-pointer"
          onRow={(record) => ({
            onClick: () => handleRowOpen(record.id),
          })}
        />
      </div>

      <ContactDrawer contactId={selectedId} open={open} onClose={handleClose} />
    </>
  );
}
