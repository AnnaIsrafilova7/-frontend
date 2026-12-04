import { useDeleteMessageMutation, useGetMessagesQuery } from "@/api/messagesApi";
import { btnDanger } from "@/lib/utils";

export default function AdminMessages() {
  const { data = [], isLoading } = useGetMessagesQuery();
  const [remove] = useDeleteMessageMutation();

  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold">Messages</h1>
      {isLoading && <p className="mt-6 text-sm">Yüklənir...</p>}
      {!isLoading && data.length === 0 && <p className="mt-6 text-sm text-forest/70">Mesaj yoxdur.</p>}
      <div className="mt-6 space-y-3">
        {data.map((m) => (
          <div key={m.id} className="rounded-2xl bg-white p-5 shadow-md">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold">{m.name}</p>
                <p className="text-xs text-forest/60">{m.email}</p>
              </div>
              <button onClick={() => remove(m.id)} className={btnDanger}>Sil</button>
            </div>
            <p className="mt-3 text-sm leading-relaxed">{m.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
