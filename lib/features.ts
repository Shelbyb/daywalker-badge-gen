const enabled = new Set((process.env.FEATURES ?? "").split(",").map((feature) => feature.trim().toLowerCase()).filter(Boolean));

export function featureEnabled(feature: string): boolean {
  return enabled.has(feature.toLowerCase());
}
