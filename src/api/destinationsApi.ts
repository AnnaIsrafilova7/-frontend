import { baseApi } from "./baseApi";
import type { Destination } from "@/types";

export const destinationsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getDestinations: build.query<Destination[], void>({
      query: () => "/destinations",
      providesTags: ["Destination"],
    }),
    addDestination: build.mutation<Destination, Omit<Destination, "id">>({
      query: (body) => ({ url: "/destinations", method: "POST", body }),
      invalidatesTags: ["Destination"],
    }),
    updateDestination: build.mutation<Destination, Destination>({
      query: ({ id, ...body }) => ({ url: `/destinations/${id}`, method: "PUT", body }),
      invalidatesTags: ["Destination", "Favorite"],
    }),
    deleteDestination: build.mutation<void, string>({
      query: (id) => ({ url: `/destinations/${id}`, method: "DELETE" }),
      invalidatesTags: ["Destination", "Favorite"],
    }),
  }),
});

export const {
  useGetDestinationsQuery,
  useAddDestinationMutation,
  useUpdateDestinationMutation,
  useDeleteDestinationMutation,
} = destinationsApi;
