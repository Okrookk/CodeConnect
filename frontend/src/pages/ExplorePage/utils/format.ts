export const fmtKm = (v?: number) =>
  typeof v === "number" ? v.toFixed(v < 10 ? 1 : 0) : "";

export const truncate = (s: string, n: number) =>
  !s ? "" : s.length <= n ? s : s.slice(0, n - 1) + "…";
