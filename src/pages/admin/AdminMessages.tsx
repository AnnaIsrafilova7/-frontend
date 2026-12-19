import { useDeleteMessageMutation, useGetMessagesQuery } from "@/api/messagesApi";
import { btnDanger } from "@/lib/utils";

export default function AdminMessages() {
  const { data = [], isLoading } = useGetMessagesQuery();
  const [remove] = useDeleteMessageMutation();

  return (
    <div>
      <h1 className="text-3xl font-semibold">Messages</h1>
      {isLoading && <p className="mt-6 text-sm">Yüklənir...</p>}
      {!isLoading && data.length === 0 && <p className="mt-6 text-sm text-muted">Mesaj yoxdur.</p>}
      <div className="mt-6 space-y-3">
        {data.map((m) => (
          <div key={m.id} className="rounded-2xl bg-surface p-5 border border-line">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold">{m.name}</p>
                <p className="text-xs text-muted">{m.email}</p>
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
