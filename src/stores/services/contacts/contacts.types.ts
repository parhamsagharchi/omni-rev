// contacts.types.ts
import {
  EContactCategory,
  EContactSource,
  EContactStatus,
  EContactSortBy,
  EContactSortOrder,
} from "./contacts.enum";

export type TContactStatus = EContactStatus;
export type TContactSource = EContactSource;
export type TContactCategory = EContactCategory;
export type TContactSortBy = EContactSortBy;
export type TContactSortOrder = EContactSortOrder;

export interface IContact {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  market: string;
  status: TContactStatus;
  created_at: string; // ISO 8601
  source: TContactSource;
  order_count: number;
  category: TContactCategory;
  total_order_amount: number;
}

/**
=========================================================
* @description get whole of contacts
* @tags See contacts
* @name getContacts
* @request GET:/contacts
* @secure
=========================================================
*/
export interface IPayloadRespContacts {
  page?: number;
  per_page?: number;
  q?: string;
  source?: TContactSource;
  category?: TContactCategory;
  status?: TContactStatus;
  market?: string;
  created_at_before?: string; // ISO 8601
  created_at_after?: string;  // ISO 8601
  sort_by?: TContactSortBy;
  sort_order?: TContactSortOrder; // default: desc (server-side)
}

export interface IRespContacts {
  data: IContact[];
  pagination: {
    page: number;
    per_page: number;
    total: number;
    total_pages: number;
  };
}

/**
=========================================================
* @description get contact by id
* @tags See contact
* @name getContactById
* @request GET:/contacts/:id
* @secure
=========================================================
*/
export type IPayloadRespContact = string; // id
export type IRespContact = IContact;

/**
=========================================================
* @description update contact by id
* @tags Update contact
* @name updateContact
* @request PUT:/contacts/:id
* @secure
=========================================================
*/
export type IPayloadUpdateContact = Partial<IContact> & { id: string };
export type IRespUpdateContact = IContact;