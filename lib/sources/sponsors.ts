import { githubAuthHeader } from "../github-app";
import { authenticatedApiPost } from "./http";
import { compact } from "./format";
import { SourceError, type Source } from "./types";

const QUERY = `query($login:String!){user(login:$login){sponsorshipsAsMaintainer(first:1){totalCount}}}`;

export const sponsors: Source = {
  id: "sponsors",
  metrics: ["sponsors"],
  async fetch({ metric, args }) {
    if (metric !== "sponsors" || !args[0] || !/^[\w-]+$/.test(args[0])) throw new SourceError("use /sponsors/sponsors/<github-user>");
    const auth = await githubAuthHeader();
    if (!auth) throw new SourceError("GitHub authentication is required");
    const token = auth.replace(/^Bearer\s+/i, "");
    const result = await authenticatedApiPost("https://api.github.com/graphql", { query: QUERY, variables: { login: args[0] } }, token, "application/json") as { data?: { user?: { sponsorshipsAsMaintainer?: { totalCount?: number } } }; errors?: unknown[] };
    if (result.errors?.length || !result.data?.user) throw new SourceError("GitHub Sponsors unavailable");
    const count = result.data.user.sponsorshipsAsMaintainer?.totalCount ?? 0;
    return { label: "sponsors", value: compact(count), numeric: count, color: "#db61a2", icon: "github" };
  },
};
