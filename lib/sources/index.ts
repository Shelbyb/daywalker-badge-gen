import { github } from "./github";
import { json } from "./json";
import { npm } from "./npm";
import { series } from "./series";
import type { Source } from "./types";

export const SOURCES: Record<string, Source> = { github, npm, json, series };
export { SourceError } from "./types";
export type { SourceResult } from "./types";
