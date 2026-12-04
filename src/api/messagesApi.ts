import { baseApi } from "./baseApi";
import type { ContactMessage } from "@/types";

export const messagesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    sendMessage: build.mutation<void, { name: string; email: string; message: string }>({
      query: (body) => ({ url: "/messages", method: "POST", body }),
      invalidatesTags: ["Message"],
    }),
    getMessages: build.query<ContactMessage[], void>({
      query: () => "/messages",
      providesTags: ["Message"],
    }),
    deleteMessage: build.mutation<void, string>({
      query: (id) => ({ url: `/messages/${id}`, method: "DELETE" }),
      invalidatesTags: ["Message"],
    }),
  }),
});

export const { useSendMessageMutation, useGetMessagesQuery, useDeleteMessageMutation } = messagesApi;
