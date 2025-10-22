import { useEffect, useMemo, useState } from "react";
import { Table, Drawer, Form, Input, Select, Button, message } from "antd";
import type { ColumnsType, TableProps } from "antd/es/table";
import {
  EContactSortBy,
  EContactSortOrder,
  EContactSource,
} from "@/stores/services/contacts/contacts.enum";
import {
  useGetContactByIdQuery,
  useUpdateContactMutation,
} from "@/stores/services/contacts";
import clsx from "clsx";
import { TContactsTable, TRow } from "../../contacts.types";
import { currency, fmtDate } from "../../contacts.utils";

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
  const [form] = Form.useForm();

  const { data: selectedContact, isFetching: contactFetching } =
    useGetContactByIdQuery(selectedId as string, { skip: !selectedId });

  const [updateContact, { isLoading: updating }] = useUpdateContactMutation();

  useEffect(() => {
    if (!selectedContact) return;
    form.setFieldsValue({
      phone_number: selectedContact.phone_number,
      first_name: selectedContact.first_name,
      last_name: selectedContact.last_name,
      email: selectedContact.email,
      source: selectedContact.source,
    });
  }, [selectedContact, form]);

  const handleRowOpen = (id: string) => {
    setSelectedId(id);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    // small delay to avoid flicker if reopening fast
    setTimeout(() => setSelectedId(null), 200);
    form.resetFields();
  };

  const onFinish = async (values: any) => {
    if (!selectedId) return;
    try {
      await updateContact({ id: selectedId, ...values }).unwrap();
      message.success("Contact updated");
      handleClose();
    } catch (err: any) {
      message.error(err?.data?.message || "Update failed");
    }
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

      <Drawer
        title="Edit contact"
        placement="right"
        width={680}
        onClose={handleClose}
        open={open}
        destroyOnClose
        styles={{ body: { background: "#F4FBF7" } }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          disabled={contactFetching || updating}
        >
          <Form.Item name="phone_number" label="Phone number">
            <Input placeholder="+1 234 567 8910" />
          </Form.Item>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Form.Item
              name="first_name"
              label="First name"
              rules={[{ required: true, message: "First name is required" }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="last_name"
              label="Last name"
              rules={[{ required: true, message: "Last name is required" }]}
            >
              <Input />
            </Form.Item>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: "Email is required" },
                { type: "email", message: "Invalid email" },
              ]}
            >
              <Input />
            </Form.Item>

            <Form.Item name="source" label="Source">
              <Select
                options={[
                  { label: "CRM", value: EContactSource.CRM },
                  { label: "Organic", value: EContactSource.Organic },
                ]}
              />
            </Form.Item>
          </div>

          <div className="flex justify-end gap-2 border-t pt-4">
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="primary" htmlType="submit" loading={updating}>
              Update
            </Button>
          </div>
        </Form>
      </Drawer>
    </>
  );
}
