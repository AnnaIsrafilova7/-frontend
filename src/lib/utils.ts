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
  "w-full rounded-lg border border-forest/20 bg-white px-3 py-2 text-sm text-forest outline-none focus:border-forest";

export const btnPrimary =
  "rounded-full bg-forest px-5 py-2 text-sm font-medium text-white transition hover:bg-forest-dark disabled:opacity-60";

export const btnDanger =
  "rounded-full border border-red-300 px-3 py-1 text-xs text-red-700 transition hover:bg-red-50";
