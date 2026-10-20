export function compact(n: number): string {
  const abs = Math.abs(n);
  if (abs >= 1e9) return trim(n / 1e9) + "B";
  if (abs >= 1e6) return trim(n / 1e6) + "M";
  if (abs >= 1e3) return trim(n / 1e3) + "k";
  return String(n);
}

function trim(n: number): string {
  return (Math.round(n * 10) / 10).toString();
}
