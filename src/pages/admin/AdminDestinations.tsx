import { useState, type FormEvent } from "react";
import {
  useAddDestinationMutation,
  useDeleteDestinationMutation,
  useGetDestinationsQuery,
  useUpdateDestinationMutation,
} from "@/api/destinationsApi";
import type { Destination } from "@/types";
import { btnDanger, btnPrimary, getErrorMessage, inputClass } from "@/lib/utils";

const empty = { name: "", location: "Sheki", image: "", description: "" };

export default function AdminDestinations() {
  const { data = [], isLoading } = useGetDestinationsQuery();
  const [add, { isLoading: adding }] = useAddDestinationMutation();
  const [update, { isLoading: updating }] = useUpdateDestinationMutation();
  const [remove] = useDeleteDestinationMutation();
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      if (editId) await update({ id: editId, ...form }).unwrap();
      else await add(form).unwrap();
      setForm(empty);
      setEditId(null);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const startEdit = (d: Destination) => {
    setEditId(d.id);
    setForm({ name: d.name, location: d.location, image: d.image, description: d.description ?? "" });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Bu yer silinsin?")) return;
    try {
      await remove(id).unwrap();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold">Destinations</h1>

      <form onSubmit={submit} className="mt-6 grid gap-3 rounded-2xl bg-white p-5 shadow-md sm:grid-cols-2">
        <h2 className="font-semibold sm:col-span-2">{editId ? "Yeri redaktə et" : "Yeni yer əlavə et"}</h2>
        <input className={inputClass} placeholder="Ad" required value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className={inputClass} placeholder="Yer (məs. Sheki)" required value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })} />
        <input className={`${inputClass} sm:col-span-2`} placeholder="Şəkil linki (məs. /images/palace.jpg və ya https://...)" required
          value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
        <textarea className={`${inputClass} sm:col-span-2`} rows={3} placeholder="Qısa təsvir" value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })} />
        {error && <p className="text-sm text-red-600 sm:col-span-2">{error}</p>}
        <div className="flex gap-2 sm:col-span-2">
          <button className={btnPrimary} disabled={adding || updating}>{editId ? "Yadda saxla" : "Əlavə et"}</button>
          {editId && (
            <button type="button" className="rounded-full border border-forest/30 px-5 py-2 text-sm"
              onClick={() => { setEditId(null); setForm(empty); }}>
              Ləğv et
            </button>
          )}
        </div>
      </form>

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-md">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-forest/10 text-forest/70">
            <tr><th className="p-3">Şəkil</th><th className="p-3">Ad</th><th className="p-3">Yer</th><th className="p-3" /></tr>
          </thead>
          <tbody>
            {isLoading && <tr><td className="p-3" colSpan={4}>Yüklənir...</td></tr>}
            {data.map((d) => (
              <tr key={d.id} className="border-b border-forest/5">
                <td className="p-3"><img src={d.image} alt={d.name} className="h-12 w-16 rounded bg-sand/40 object-cover" /></td>
                <td className="p-3 font-medium">{d.name}</td>
                <td className="p-3">{d.location}</td>
                <td className="flex gap-2 p-3">
                  <button onClick={() => startEdit(d)} className="rounded-full border border-forest/30 px-3 py-1 text-xs">Redaktə</button>
                  <button onClick={() => handleDelete(d.id)} className={btnDanger}>Sil</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
