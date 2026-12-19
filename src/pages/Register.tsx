import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch } from "@/app/hooks";
import { useRegisterMutation } from "@/api/authApi";
import { setCredentials } from "@/features/auth/authSlice";
import { useT } from "@/hooks/useT";
import { btnPrimary, getErrorMessage, inputClass } from "@/lib/utils";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [register, { isLoading }] = useRegisterMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const t = useT();

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) {
      setError(t("register.short"));
      return;
    }
    try {
      const res = await register(form).unwrap();
      dispatch(setCredentials(res));
      navigate("/");
    } catch (err) {
      setError(getErrorMessage(err, t("register.error")));
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <div className="rounded-2xl border border-line bg-surface p-8">
        <h1 className="text-3xl font-semibold tracking-tight">{t("register.title")}</h1>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <input className={inputClass} placeholder={t("register.name")} required value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className={inputClass} type="email" placeholder={t("login.email")} required value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className={inputClass} type="password" placeholder={t("register.password")} required value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} />
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button className={`${btnPrimary} w-full py-3`} disabled={isLoading}>
            {isLoading ? t("login.wait") : t("register.submit")}
          </button>
        </form>
        <p className="mt-6 text-sm text-muted">
          {t("register.hasAccount")} <Link to="/login" className="font-semibold text-accent hover:underline">{t("register.signin")}</Link>
        </p>
      </div>
    </div>
  );
}
