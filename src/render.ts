import type { LinkItem } from "./content";

/** Escape text so content strings can never inject HTML. */
export function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );
}

export function links(items: LinkItem[], cls = "link-list"): string {
  return `<ul class="${cls}">${items
    .map((i) => `<li><a href="${esc(i.href)}">${esc(i.label)}</a></li>`)
    .join("")}</ul>`;
}

export function panel(title: string, body: string, bodyClass = "panel-body"): string {
  return `<section class="panel"><h2 class="panel-title">${esc(title)}</h2><div class="${bodyClass}">${body}</div></section>`;
}

/**
 * Placeholder picture. Uses CSS variables from theme.css, so it recolors with
 * the theme. Replace with <img src="..."> in your own content.
 */
export function placeholder(w: number, h: number, n: 1 | 2 | 3, label = ""): string {
  return `<svg class="thumb" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label || "placeholder image")}">
    <rect width="${w}" height="${h}" fill="var(--color-placeholder-${n})"/>
    <circle cx="${w * 0.35}" cy="${h * 0.45}" r="${h * 0.22}" fill="rgba(255,255,255,.55)"/>
    <circle cx="${w * 0.65}" cy="${h * 0.5}" r="${h * 0.26}" fill="rgba(0,0,0,.3)"/>
  </svg>`;
}

export function playIcon(): string {
  return `<svg viewBox="0 0 24 28" aria-hidden="true"><rect width="24" height="28" fill="var(--color-nav-bar)"/><polygon points="8,7 18,14 8,21" fill="var(--color-nav-bar-text)"/></svg>`;
}

/**
 * Panel holding preformatted ASCII text. Whitespace is preserved exactly and
 * the text is escaped, so characters like < and & are safe to use.
 */
export function asciiPanel(title: string, art: string): string {
  const text = art.replace(/^\n+|\s+$/g, "");
  return panel(title, `<pre class="ascii" aria-label="ASCII art">${esc(text)}</pre>`, "ascii-body");
}
