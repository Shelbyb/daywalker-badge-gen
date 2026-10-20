const MAP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/** XML-escape any text that ends up inside SVG. Always use this for user input. */
export function esc(input: string): string {
  // Strip control characters that are illegal in XML 1.0.
  // eslint-disable-next-line no-control-regex
  return input.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/[&<>"']/g, (c) => MAP[c]);
}
