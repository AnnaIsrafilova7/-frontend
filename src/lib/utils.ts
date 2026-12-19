export function getErrorMessage(e: unknown, fallback = "Xəta baş verdi"): string {
  if (typeof e === "object" && e !== null && "data" in e) {
    const d = (e as { data?: unknown }).data;
    if (typeof d === "object" && d !== null && "message" in d) {
      const m = (d as { message: unknown }).message;
      if (typeof m === "string") return m;
    }
  }
  return fallback;
}

export const inputClass =
  "w-full rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm text-ink outline-none placeholder:text-muted focus:border-accent";

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-onaccent transition hover:bg-accent-dark disabled:opacity-60";

export const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-white/10";

export const btnDanger =
  "rounded-full border border-red-400/40 px-3 py-1 text-xs text-red-300 transition hover:bg-red-500/10";

export const cardClass = "rounded-2xl border border-line bg-surface";
