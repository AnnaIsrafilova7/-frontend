import { Link } from "react-router-dom";
import DestinationCard from "@/components/DestinationCard";
import { useGetFavoritesQuery } from "@/api/favoritesApi";
import { useFavorites } from "@/hooks/useFavorites";
import { useT } from "@/hooks/useT";

export default function Favorites() {
  const { data = [], isLoading } = useGetFavoritesQuery();
  const { toggle } = useFavorites();
  const t = useT();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">{t("fav.title")}</h1>
      {isLoading && <p className="mt-6 text-sm text-muted">{t("common.loading")}</p>}
      {!isLoading && data.length === 0 && (
        <p className="mt-6 text-muted">
          {t("fav.empty")} <Link to="/destinations" className="font-semibold text-accent hover:underline">{t("fav.browse")}</Link>
        </p>
      )}
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {data.map((d) => (
          <DestinationCard key={d.id} {...d} liked onToggle={() => toggle(d.id)} />
        ))}
      </div>
    </div>
  );
}
