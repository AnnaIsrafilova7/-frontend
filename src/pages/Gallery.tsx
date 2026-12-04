import { useGetGalleryQuery } from "@/api/galleryApi";
import { useT } from "@/hooks/useT";
import { fallbackGallery } from "@/data/destinations";

export default function Gallery() {
  const { data, isError, isLoading } = useGetGalleryQuery();
  const t = useT();
  const list = data ?? (isError ? fallbackGallery : []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-4xl font-semibold">{t("gal.title")}</h1>
      {isLoading && <p className="mt-6 text-sm text-forest/60">{t("common.loading")}</p>}
      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {list.map((g, i) => (
          <img key={g.id} src={g.image} alt={`Sheki ${i + 1}`} className="h-48 w-full rounded-xl bg-sand/40 object-cover" />
        ))}
      </div>
    </div>
  );
}
