import { baseApi } from "./baseApi";
import type { Destination } from "@/types";

export const favoritesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getFavorites: build.query<Destination[], void>({
      query: () => "/favorites",
      providesTags: ["Favorite"],
    }),
    addFavorite: build.mutation<void, string>({
      query: (destinationId) => ({ url: `/favorites/${destinationId}`, method: "POST" }),
      invalidatesTags: ["Favorite"],
    }),
    removeFavorite: build.mutation<void, string>({
      query: (destinationId) => ({ url: `/favorites/${destinationId}`, method: "DELETE" }),
      invalidatesTags: ["Favorite"],
    }),
  }),
});

export const { useGetFavoritesQuery, useAddFavoriteMutation, useRemoveFavoriteMutation } = favoritesApi;
