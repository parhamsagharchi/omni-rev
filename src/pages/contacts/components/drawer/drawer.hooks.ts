import { useEffect, useState } from "react";
import { Form, message } from "antd";
import {
  useGetContactByIdQuery,
  useUpdateContactMutation,
} from "@/stores/services/contacts";

import { EContactSource } from "@/stores/services/contacts/contacts.enum";
import { IContactFormValues, IUseContactDrawer } from "./drawer.types";

export default function useContactDrawer({
  contactId,
  onClose,
}: IUseContactDrawer) {
  const [form] = Form.useForm<IContactFormValues>();
  const [submitted, setSubmitted] = useState(false);

  const { data: contact, isFetching: contactFetching } = useGetContactByIdQuery(
    contactId as string,
    {
      skip: !contactId,
    }
  );
  const [updateContact, { isLoading }] = useUpdateContactMutation();

  useEffect(() => {
    if (contact) {
      form.setFieldsValue({
        phone_number: contact.phone_number,
        first_name: contact.first_name,
        last_name: contact.last_name,
        email: contact.email,
        source:
          contact.source &&
          Object.values(EContactSource).includes(contact.source)
            ? contact.source
            : undefined,
      });
    } else {
      form.resetFields();
    }
  }, [contact, form]);

  const onFinish = async (values: IContactFormValues) => {
    if (!contactId) return;
    try {
      await updateContact({ id: contactId, ...values }).unwrap();
      message.success("Contact updated successfully ✅");

      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        form.resetFields();
        onClose();
      }, 600);
    } catch (error: any) {
      message.error(error?.data?.message || "Update failed");
    }
  };

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  return {
    form,
    onFinish,
    handleClose,
    isLoading,
    contactFetching,
    submitted,
  };
}
