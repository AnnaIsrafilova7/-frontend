import { useState, type FormEvent } from "react";
import { useSendMessageMutation } from "@/api/messagesApi";
import { useT } from "@/hooks/useT";
import { btnPrimary, getErrorMessage, inputClass } from "@/lib/utils";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [send, { isLoading }] = useSendMessageMutation();
  const t = useT();

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus(null);
    try {
      await send(form).unwrap();
      setForm({ name: "", email: "", message: "" });
      setStatus({ ok: true, text: t("contact.success") });
    } catch (err) {
      setStatus({ ok: false, text: getErrorMessage(err) });
    }
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">{t("contact.title")}</h1>
      <p className="mt-2 text-muted">{t("contact.subtitle")}</p>
      <form onSubmit={submit} className="mt-8 space-y-4 rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <input className={inputClass} placeholder={t("contact.name")} required value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className={inputClass} type="email" placeholder={t("contact.email")} required value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <textarea className={inputClass} rows={5} placeholder={t("contact.message")} required value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })} />
        {status && <p className={`text-sm ${status.ok ? "text-accent" : "text-red-400"}`}>{status.text}</p>}
        <button className={btnPrimary} disabled={isLoading}>
          {isLoading ? t("contact.sending") : t("contact.send")}
        </button>
      </form>
    </div>
  );
}
