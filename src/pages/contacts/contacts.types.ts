import {
  EContactSortBy,
  EContactSortOrder,
  EContactStatus,
} from "@/stores/services/contacts/contacts.enum";
import { useContactsController } from "./contacts.hooks";
import { IContact } from "@/stores/services/contacts/contacts.types";

export type TState = {
  page: number;
  perPage: number;
  q: string;
  status: EContactStatus | undefined;
  market: string;
  sortBy: EContactSortBy;
  sortOrder: EContactSortOrder;
};

export type TAction =
  | { type: "SET_PAGE"; payload: number }
  | { type: "SET_PER_PAGE"; payload: number }
  | { type: "SET_QUERY"; payload: string }
  | { type: "SET_STATUS"; payload?: EContactStatus | undefined }
  | { type: "SET_MARKET"; payload: string }
  | {
      type: "SET_SORT";
      payload: { field: EContactSortBy; order: EContactSortOrder };
    }
  | { type: "RESET_PAGE" };

export type IUseContactsController = ReturnType<typeof useContactsController>;

export type TRow = IContact & { key: string };

export type TContactsFilters = { ctrl: IUseContactsController };
export type TContactsTable = { ctrl: IUseContactsController };
