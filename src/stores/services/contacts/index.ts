import { createApi } from "@reduxjs/toolkit/query/react";
import { interceptor } from "@/stores/interceptors";
import type {
  IRespContacts,
  IPayloadRespContacts,
  IRespContact,
  IPayloadRespContact,
  IRespUpdateContact,
  IPayloadUpdateContact,
} from "./contacts.types";

export const contactsApi = createApi({
  reducerPath: "contactsApi",
  baseQuery: interceptor,
  tagTypes: ["Contacts"],
  endpoints: (builder) => ({
    getContacts: builder.query<IRespContacts, IPayloadRespContacts>({
      query: (params) => ({
        url: "contacts",
        method: "GET",
        params,
      }),

      providesTags: () => [{ type: "Contacts", id: "LIST" }],
    }),

    getContactById: builder.query<IRespContact, IPayloadRespContact>({
      query: (id) => ({
        url: `contacts/${id}`,
        method: "GET",
      }),

      providesTags: (_res, _err, id) => [{ type: "Contacts", id }],
    }),

    updateContact: builder.mutation<IRespUpdateContact, IPayloadUpdateContact>({
      query: ({ id, ...patch }) => ({
        url: `contacts/${id}`,
        method: "PUT",
        body: patch,
      }),

      invalidatesTags: (_res, _err, { id }) => [
        { type: "Contacts", id },
        { type: "Contacts", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetContactsQuery,
  useGetContactByIdQuery,
  useUpdateContactMutation,
} = contactsApi;