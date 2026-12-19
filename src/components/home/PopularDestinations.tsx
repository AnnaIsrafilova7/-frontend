import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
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
    <section>
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">{t("pop.label")}</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{t("pop.title")}</h2>
        </div>
        <Link to="/destinations" className="flex items-center gap-1 text-sm font-medium text-accent hover:underline">
          {t("pop.viewAll")} <ArrowRight size={16} />
        </Link>
      </div>
      {isLoading && <p className="text-sm text-muted">{t("common.loading")}</p>}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {list.map((d) => (
          <DestinationCard key={d.id} {...d} liked={isLiked(d.id)} onToggle={() => toggle(d.id)} />
        ))}
      </div>
    </section>
  );
}
