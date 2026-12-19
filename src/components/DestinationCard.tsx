import { Heart, MapPin } from "lucide-react";
import { useT } from "@/hooks/useT";

interface Props {
  name: string;
  location: string;
  image: string;
  liked?: boolean;
  onToggle?: () => void;
}

export default function DestinationCard({ name, location, image, liked = false, onToggle }: Props) {
  const t = useT();
  return (
    <div className="group overflow-hidden rounded-2xl border border-line bg-surface transition hover:border-accent/50">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-44 w-full bg-surface-2 object-cover transition duration-500 group-hover:scale-105"
        />
        <button
          onClick={onToggle}
          aria-label={t("card.fav")}
          aria-pressed={liked}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition ${
            liked ? "bg-accent text-onaccent" : "bg-base/60 text-ink hover:bg-base/80"
          }`}
        >
          <Heart size={18} fill={liked ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="p-4">
        <h3 className="text-sm font-semibold">{name}</h3>
        <p className="mt-1.5 flex items-center gap-1 text-xs text-muted">
          <MapPin size={12} /> {location}
        </p>
      </div>
    </div>
  );
}
