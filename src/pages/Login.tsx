import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch } from "@/app/hooks";
import { useLoginMutation } from "@/api/authApi";
import { setCredentials } from "@/features/auth/authSlice";
import { useT } from "@/hooks/useT";
import { btnPrimary, getErrorMessage, inputClass } from "@/lib/utils";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const t = useT();

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await login(form).unwrap();
      dispatch(setCredentials(res));
      navigate(res.user.role === "admin" ? "/admin" : "/");
    } catch (err) {
      setError(getErrorMessage(err, t("login.error")));
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <div className="rounded-2xl border border-line bg-surface p-8">
        <h1 className="text-3xl font-semibold tracking-tight">{t("login.title")}</h1>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <input className={inputClass} type="email" placeholder={t("login.email")} required value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className={inputClass} type="password" placeholder={t("login.password")} required value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} />
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button className={`${btnPrimary} w-full py-3`} disabled={isLoading}>
            {isLoading ? t("login.wait") : t("login.submit")}
          </button>
        </form>
        <p className="mt-6 text-sm text-muted">
          {t("login.noAccount")} <Link to="/register" className="font-semibold text-accent hover:underline">{t("login.signup")}</Link>
        </p>
      </div>
    </div>
  );
}
