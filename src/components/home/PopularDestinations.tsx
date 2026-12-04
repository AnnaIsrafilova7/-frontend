import { Link } from "react-router-dom";
import DestinationCard from "@/components/DestinationCard";
import { useGetDestinationsQuery } from "@/api/destinationsApi";
import { useFavorites } from "@/hooks/useFavorites";
import { useT } from "@/hooks/useT";
import { fallbackDestinations } from "@/data/destinations";

export default function PopularDestinations() {
  const { data, isError, isLoading } = useGetDestinationsQuery();
  const { isLiked, toggle } = useFavorites();
  const t = useT();
  const list = (data ?? (isError ? fallbackDestinations : [])).slice(0, 4);

  return (
    <div>
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="font-serif text-2xl font-semibold sm:text-3xl">{t("pop.title")}</h2>
        <Link to="/destinations" className="text-sm font-medium">{t("pop.viewAll")}</Link>
      </div>
      {isLoading && <p className="text-sm text-forest/60">{t("common.loading")}</p>}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {list.map((d) => (
          <DestinationCard key={d.id} {...d} liked={isLiked(d.id)} onToggle={() => toggle(d.id)} />
        ))}
      </div>
    </div>
  );
}
