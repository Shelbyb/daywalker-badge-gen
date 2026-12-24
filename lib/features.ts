/** Parse FEATURES as a comma-separated list.
 *
 * The value is intentionally read when featureEnabled is called instead of at
 * module load time. This keeps the behavior correct for blank, single-value,
 * and comma-separated environment values in dev and server deployments.
 */
export function parseFeatures(value: string | undefined): Set<string> {
  return new Set(
    (value ?? "")
      .split(",")
      .map((feature) => feature.trim().toLowerCase())
      .filter(Boolean),
  );
}

export function featureEnabled(feature: string): boolean {
  return parseFeatures(process.env.FEATURES).has(feature.trim().toLowerCase());
}
