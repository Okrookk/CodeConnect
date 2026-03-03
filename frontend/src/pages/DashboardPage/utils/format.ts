export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const round2 = (n: number) => Math.round(n * 100) / 100;
export const format2 = (n: number) => round2(n).toFixed(2);
export const withComma = (x: number | string) => String(x).replace(".", ",");
export const withinTolerance = (sum: number, target = 1, eps = 1e-6) =>
  Math.abs(sum - target) <= eps;
export const clampRadius = (v: number) =>
  Math.max(1, Math.min(1000, Math.round(v)));
