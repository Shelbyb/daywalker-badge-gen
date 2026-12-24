export interface SourceResult {
  label: string;
  value: string;
  /** Default colour of the value segment (hex). */
  color?: string;
  series?: number[];
  icon?: string;
  /** Raw number behind `value`, used for colour scales (?ts=…&tc=…). */
  numeric?: number;
  stale?: boolean;
}

export interface SourceContext {
  /** Metric name from the URL, e.g. "stars". */
  metric: string;
  /** Remaining path segments, e.g. ["vercel", "next.js"]. */
  args: string[];
  query: URLSearchParams;
  githubToken?: string;
}

export interface Source {
  id: string;
  /** Metrics this source understands, shown in the editor. */
  metrics: readonly string[];
  fetch(ctx: SourceContext): Promise<SourceResult>;
}

export class SourceError extends Error {}
