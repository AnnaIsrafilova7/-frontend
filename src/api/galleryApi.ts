import { baseApi } from "./baseApi";
import type { GalleryItem } from "@/types";

export const galleryApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getGallery: build.query<GalleryItem[], void>({
      query: () => "/gallery",
      providesTags: ["Gallery"],
    }),
    addGalleryItem: build.mutation<GalleryItem, { image: string }>({
      query: (body) => ({ url: "/gallery", method: "POST", body }),
      invalidatesTags: ["Gallery"],
    }),
    deleteGalleryItem: build.mutation<void, string>({
      query: (id) => ({ url: `/gallery/${id}`, method: "DELETE" }),
      invalidatesTags: ["Gallery"],
    }),
  }),
});

export const { useGetGalleryQuery, useAddGalleryItemMutation, useDeleteGalleryItemMutation } = galleryApi;
