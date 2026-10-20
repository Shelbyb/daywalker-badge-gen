import { DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

/** Plain-text summary for AI crawlers and assistants (llms.txt convention). */
export function GET() {
  const body = `# ${SITE_NAME}

> ${DESCRIPTION}

${SITE_NAME} renders README badges as SVG from a URL. No signup, no API key.

## Pages
- [Editor](${SITE_URL}/editor): design a badge and copy Markdown, HTML, URL or React
- [Catalogue](${SITE_URL}/catalogue): ready-made badges for thousands of languages and tools
- [Boards](${SITE_URL}/boards): save sets of badges in your browser

## Badge URLs
- Static: ${SITE_URL}/b/<style>/<label>/<value>.svg?c=<colours>&i=<icon>&t=<light|dark|auto>&a=<pulse|shimmer|blink>
- Live: ${SITE_URL}/s/<github|npm|pypi|crates|codecov|json|series>/<metric>/<args>?style=<style>
- Styles: flatplus, gradient, outline, pill, glossy, neon, retro, minimal, ribbon, terminal
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
}
