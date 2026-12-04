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
    <div className="overflow-hidden rounded-2xl bg-white shadow-md">
      <div className="relative">
        <img src={image} alt={name} className="h-36 w-full bg-sand/40 object-cover" />
        <button
          onClick={onToggle}
          aria-label={t("card.fav")}
          className={`absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full ${
            liked ? "bg-forest text-white" : "bg-white/85 text-forest"
          }`}
        >
          <Heart size={18} fill={liked ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="p-3">
        <h3 className="text-sm font-semibold">{name}</h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-forest/70">
          <MapPin size={12} /> {location}
        </p>
      </div>
    </div>
  );
}
