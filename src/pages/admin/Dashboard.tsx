import { useGetDestinationsQuery } from "@/api/destinationsApi";
import { useGetGalleryQuery } from "@/api/galleryApi";
import { useGetUsersQuery } from "@/api/usersApi";
import { useGetMessagesQuery } from "@/api/messagesApi";
import { useAppSelector } from "@/app/hooks";

export default function Dashboard() {
  const user = useAppSelector((s) => s.auth.user);
  const { data: destinations } = useGetDestinationsQuery();
  const { data: gallery } = useGetGalleryQuery();
  const { data: users } = useGetUsersQuery();
  const { data: messages } = useGetMessagesQuery();

  const stats = [
    { label: "Yerlər", value: destinations?.length },
    { label: "Qalereya şəkilləri", value: gallery?.length },
    { label: "İstifadəçilər", value: users?.length },
    { label: "Mesajlar", value: messages?.length },
  ];

  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold">Dashboard</h1>
      <p className="mt-1 text-sm text-forest/70">Xoş gəldin, {user?.name}.</p>
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-white p-5 shadow-md">
            <p className="text-sm text-forest/70">{s.label}</p>
            <p className="mt-2 font-serif text-4xl font-semibold">{s.value ?? "-"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
