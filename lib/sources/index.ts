import { codecov } from "./codecov";
import { docker } from "./docker";
import { crates } from "./crates";
import { github } from "./github";
import { json } from "./json";
import { npm } from "./npm";
import { pypi } from "./pypi";
import { series } from "./series";
import { marketplaces } from "./marketplaces";
import { nuget, rubygems } from "./packages";
import { publicApis } from "./public-apis";
import { sponsors } from "./sponsors";
import { monitoring } from "./monitoring";
import { optionalProviders } from "./optional-providers";
import type { Source } from "./types";

export const SOURCES: Record<string, Source> = { github, npm, pypi, crates, codecov, docker, json, series, sponsors, ...monitoring, ...optionalProviders, ...marketplaces, rubygems, nuget, ...publicApis };
export { SourceError } from "./types";
export type { SourceResult } from "./types";
