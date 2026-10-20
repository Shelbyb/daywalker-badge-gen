/** Cheap liveness probe for App Platform: no rendering, no upstream calls. */
export function GET() {
  return new Response("ok", { headers: { "Cache-Control": "no-store", "Content-Type": "text/plain" } });
}
