import { EContactSource } from "@/stores/services/contacts/contacts.enum";

export interface IContactDrawer {
  contactId: string | null;
  open: boolean;
  onClose: () => void;
}

export interface IUseContactDrawer {
  contactId: string | null;
  onClose: () => void;
}

export interface IContactFormValues {
  phone_number?: string;
  first_name: string;
  last_name: string;
  email: string;
  source?: EContactSource;
}
