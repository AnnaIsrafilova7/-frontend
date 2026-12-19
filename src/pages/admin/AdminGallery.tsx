import { useState, type FormEvent } from "react";
import {
  useAddGalleryItemMutation,
  useDeleteGalleryItemMutation,
  useGetGalleryQuery,
} from "@/api/galleryApi";
import { btnDanger, btnPrimary, getErrorMessage, inputClass } from "@/lib/utils";

export default function AdminGallery() {
  const { data = [], isLoading } = useGetGalleryQuery();
  const [add, { isLoading: adding }] = useAddGalleryItemMutation();
  const [remove] = useDeleteGalleryItemMutation();
  const [image, setImage] = useState("");
  const [error, setError] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await add({ image }).unwrap();
      setImage("");
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Bu şəkil silinsin?")) return;
    try {
      await remove(id).unwrap();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-semibold">Gallery</h1>
      <form onSubmit={submit} className="mt-6 flex flex-col gap-3 rounded-2xl bg-surface p-5 border border-line sm:flex-row">
        <input className={inputClass} placeholder="Şəkil linki" required value={image} onChange={(e) => setImage(e.target.value)} />
        <button className={btnPrimary} disabled={adding}>Əlavə et</button>
      </form>
      {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
      {isLoading && <p className="mt-6 text-sm">Yüklənir...</p>}
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {data.map((g) => (
          <div key={g.id} className="rounded-2xl bg-surface p-2 border border-line">
            <img src={g.image} alt="" className="h-32 w-full rounded-xl bg-surface-2 object-cover" />
            <div className="p-2"><button onClick={() => handleDelete(g.id)} className={btnDanger}>Sil</button></div>
          </div>
        ))}
      </div>
    </div>
  );
}
