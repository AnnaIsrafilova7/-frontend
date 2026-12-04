import { useState } from "react";
import DestinationCard from "@/components/DestinationCard";
import { destinations } from "@/data/destinations";

export default function App() {
  const [liked, setLiked] = useState<number[]>([]);

  const toggleLike = (id: number) => {
    setLiked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="mx-auto max-w-7xl p-6">
      <h1 className="font-serif text-4xl font-semibold">Popular Destinations</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {destinations.map((d) => (
          <DestinationCard
            key={d.id}
            {...d}
            liked={liked.includes(d.id)}
            onToggle={() => toggleLike(d.id)}
          />
        ))}
      </div>
    </div>
  );
}