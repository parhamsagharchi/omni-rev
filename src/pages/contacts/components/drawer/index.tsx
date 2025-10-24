import { Button, Drawer, Form, Input, Select } from "antd";
import { useTranslation } from "react-i18next";
import { EContactSource } from "@/stores/services/contacts/contacts.enum";
import { IContactDrawer } from "./drawer.types";
import { schema } from "./drawer.schema";
import useContactDrawer from "./drawer.hooks";

export default function ContactDrawer({
  contactId,
  open,
  onClose,
}: IContactDrawer) {
  const { t } = useTranslation();
  const { form, onFinish, isLoading, contactFetching } = useContactDrawer({
    contactId,
    onClose,
  });
  const validationSchema = schema();

  return (
    <Drawer
      title={t("editContact")}
      placement="right"
      width={680}
      onClose={onClose}
      open={open}
      destroyOnClose
      footer={
        <div className="flex justify-end gap-2">
          <Button onClick={onClose}>{t("cancel")}</Button>
          <Button
            type="primary"
            htmlType="submit"
            form="contact-edit-form"
            loading={isLoading}
          >
            {t("update")}
          </Button>
        </div>
      }
      styles={{
        body: { background: "rgb(var(--sidebar))", paddingBottom: 0 },
        footer: {
          background: "rgb(var(--surface))",
          borderTop: "1px solid rgb(var(--border))",
          padding: "16px 24px",
          paddingBottom: "calc(16px + env(safe-area-inset-bottom))",
        },
      }}
    >
      <Form
        id="contact-edit-form"
        form={form}
        layout="vertical"
        onFinish={onFinish}
        disabled={contactFetching || isLoading}
      >
        <Form.Item name="phone_number" label={t("phoneNumber")}>
          <Input placeholder="+1 234 567 8910" />
        </Form.Item>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item
            name="first_name"
            label={t("firstName")}
            rules={validationSchema.first_name}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="last_name"
            label={t("lastName")}
            rules={validationSchema.last_name}
          >
            <Input />
          </Form.Item>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item
            name="email"
            label={t("email")}
            rules={validationSchema.email}
          >
            <Input />
          </Form.Item>
          <Form.Item name="source" label={t("source")}>
            <Select
              options={[
                { label: "CRM", value: EContactSource.CRM },
                { label: "Organic", value: EContactSource.Organic },
              ]}
            />
          </Form.Item>
        </div>
      </Form>
    </Drawer>
  );
}
