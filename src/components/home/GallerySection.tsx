import { Link } from "react-router-dom";
import { useGetGalleryQuery } from "@/api/galleryApi";
import { useT } from "@/hooks/useT";
import { fallbackGallery } from "@/data/destinations";

export default function GallerySection() {
  const { data, isError } = useGetGalleryQuery();
  const t = useT();
  const list = (data ?? (isError ? fallbackGallery : [])).slice(0, 5);

  return (
    <div>
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="font-serif text-2xl font-semibold sm:text-3xl">{t("gal.title")}</h2>
        <Link to="/gallery" className="text-sm font-medium">{t("gal.viewAll")}</Link>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {list.map((g, i) => (
          <img key={g.id} src={g.image} alt={`Sheki ${i + 1}`} className="h-36 w-full rounded-xl bg-sand/40 object-cover" />
        ))}
      </div>
    </div>
  );
}
