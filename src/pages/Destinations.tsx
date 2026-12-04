import { useState } from "react";
import DestinationCard from "@/components/DestinationCard";
import { useGetDestinationsQuery } from "@/api/destinationsApi";
import { useFavorites } from "@/hooks/useFavorites";
import { useT } from "@/hooks/useT";
import { fallbackDestinations } from "@/data/destinations";
import { inputClass } from "@/lib/utils";

export default function Destinations() {
  const [search, setSearch] = useState("");
  const { data, isError, isLoading } = useGetDestinationsQuery();
  const { isLiked, toggle } = useFavorites();
  const t = useT();
  const list = (data ?? (isError ? fallbackDestinations : [])).filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-4xl font-semibold">{t("dest.title")}</h1>
      <p className="mt-2 text-forest/70">{t("dest.subtitle")}</p>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={t("dest.search")}
        className={`${inputClass} mt-6 max-w-sm`}
      />
      {isLoading && <p className="mt-6 text-sm text-forest/60">{t("common.loading")}</p>}
      {!isLoading && list.length === 0 && <p className="mt-6 text-sm text-forest/60">{t("dest.empty")}</p>}
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {list.map((d) => (
          <DestinationCard key={d.id} {...d} liked={isLiked(d.id)} onToggle={() => toggle(d.id)} />
        ))}
      </div>
    </div>
  );
}
