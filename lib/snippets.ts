export interface Snippets {
  markdown: string;
  html: string;
  url: string;
  react: string;
  vue: string;
  astro: string;
}

/** Output formats for a finished badge. `url` must be absolute. */
export function buildSnippets(url: string, alt: string, link?: string): Snippets {
  const a = alt.replace(/[[\]"<>]/g, "");
  const img = `![${a}](${url})`;
  return {
    markdown: link ? `[${img}](${link})` : img,
    html: link ? `<a href="${link}"><img src="${url}" alt="${a}" /></a>` : `<img src="${url}" alt="${a}" />`,
    url,
    react: link
      ? `<a href="${link}"><img src="${url}" alt="${a}" loading="lazy" /></a>`
      : `<img src="${url}" alt="${a}" loading="lazy" />`,
    vue: link ? `<a href="${link}"><img src="${url}" alt="${a}" loading="lazy" /></a>` : `<img src="${url}" alt="${a}" loading="lazy" />`,
    astro: link ? `<a href="${link}"><img src="${url}" alt="${a}" loading="lazy" /></a>` : `<img src="${url}" alt="${a}" loading="lazy" />`,
  };
}
