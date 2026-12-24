import packageJson from "../../../package.json";

/** IETF Health Check Response Format draft, media type application/health+json. */
export function GET() {
  return Response.json(
    {
      status: "pass",
      version: packageJson.version,
      releaseId: process.env.VERCEL_GIT_COMMIT_SHA ?? process.env.GITHUB_SHA ?? "unknown",
      description: "Badgesmith API is ready to serve requests",
      links: { self: "/api/health" },
    },
    {
      headers: {
        "Content-Type": "application/health+json; charset=utf-8",
        "Cache-Control": "public, max-age=30, must-revalidate",
      },
    },
  );
}
