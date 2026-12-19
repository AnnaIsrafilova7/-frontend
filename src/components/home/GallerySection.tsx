import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useGetGalleryQuery } from "@/api/galleryApi";
import { useT } from "@/hooks/useT";
import { fallbackGallery } from "@/data/destinations";

export default function GallerySection() {
  const { data, isError } = useGetGalleryQuery();
  const t = useT();
  const list = (data ?? (isError ? fallbackGallery : [])).slice(0, 5);

  return (
    <section>
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">{t("gal.label")}</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{t("gal.title")}</h2>
        </div>
        <Link to="/gallery" className="flex items-center gap-1 text-sm font-medium text-accent hover:underline">
          {t("gal.viewAll")} <ArrowRight size={16} />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {list.map((g, i) => (
          <img
            key={g.id}
            src={g.image}
            alt={`Sheki ${i + 1}`}
            className="h-44 w-full rounded-xl border border-line bg-surface-2 object-cover"
          />
        ))}
      </div>
    </section>
  );
}
