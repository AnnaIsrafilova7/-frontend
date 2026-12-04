import type { Destination, GalleryItem } from "@/types";

// Backend işləməyəndə göstərilən ehtiyat məlumat
export const fallbackDestinations: Destination[] = [
  { id: "1", name: "Sheki Khan's Palace", location: "Sheki", image: "/images/palace.jpg", description: "18-ci əsrdə tikilmiş, şəbəkə pəncərələri və freskaları ilə məşhur saray." },
  { id: "2", name: "Caravanserai", location: "Sheki", image: "/images/caravanserai.jpg", description: "İpək Yolunun tacirləri üçün tikilmiş tarixi karvansaray." },
  { id: "3", name: "Kish Alban Temple", location: "Sheki", image: "/images/kish.jpg", description: "Qafqaz Albaniyası dövrünə aid qədim məbəd." },
  { id: "4", name: "Sheki Reserve", location: "Sheki", image: "/images/reserve.jpg", description: "Meşələr və dağlarla əhatə olunmuş təbiət qoruğu." },
];

export const fallbackGallery: GalleryItem[] = ["g1", "g2", "g3", "g4", "g5"].map((n) => ({
  id: n,
  image: `/images/${n}.jpg`,
}));
