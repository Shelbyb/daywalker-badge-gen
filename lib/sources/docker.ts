import { cachedApi } from "./http";
import { compact } from "./format";
import { SourceError, type Source } from "./types";

interface DockerRepo { pull_count: number; last_updated: string | null; name: string; description?: string; star_count?: number; }
interface DockerTags { count: number; }

export const docker: Source = {
  id: "docker",
  metrics: ["pulls", "updated", "stars", "tags"],
  async fetch({ metric, args }) {
    const [namespace, image] = args;
    if (!namespace || !image || !/^[\w.-]+$/.test(namespace) || !/^[\w.-]+$/.test(image)) throw new SourceError("use /s/docker/<metric>/<namespace>/<image>");
    const data = (await cachedApi(`https://hub.docker.com/v2/repositories/${encodeURIComponent(namespace)}/${encodeURIComponent(image)}`)) as DockerRepo;
    if (metric === "pulls") return { label: "pulls", value: compact(data.pull_count), numeric: data.pull_count, color: "#2496ed", icon: "docker" };
    if (metric === "updated") return { label: "updated", value: data.last_updated ? new Date(data.last_updated).toISOString().slice(0, 10) : "unknown", color: "#2496ed", icon: "docker" };
    if (metric === "stars") return { label: "stars", value: compact(data.star_count ?? 0), numeric: data.star_count ?? 0, color: "#2496ed", icon: "docker" };
    if (metric === "tags") {
      const tags = (await cachedApi(`https://hub.docker.com/v2/repositories/${encodeURIComponent(namespace)}/${encodeURIComponent(image)}/tags?page_size=1`)) as DockerTags;
      return { label: "tags", value: compact(tags.count), numeric: tags.count, color: "#2496ed", icon: "docker" };
    }
    throw new SourceError(`unknown metric: ${metric}`);
  },
};
