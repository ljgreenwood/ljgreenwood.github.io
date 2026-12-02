import "./theme.css";
import "./style.css";
import { site, leftColumn, rightColumn, article, teaser, footer, asciiBlock } from "./content";
import { esc, links, panel, placeholder, playIcon, asciiPanel } from "./render";

function header(): string {
  return `
  <header class="header">
    <div class="logo">${esc(site.name)}<small>${esc(site.tagline)}</small></div>
    ${site.adSlots.map((t) => `<div class="ad">${esc(t)}</div>`).join("")}
  </header>`;
  // <nav class="breadcrumb" aria - label="Breadcrumb" >
  //   ${ site.breadcrumb.map((b) => `<a href="${esc(b.href)}">${esc(b.label)}</a>`).join(" &raquo; ") }
  // </nav>`;
}

function channelPicker(): string {
  return `< form class="field-row" data - noop >
    <select aria - label="Channel" > ${leftColumn.channels
      .map((c) => `<option>${esc(c)}</option>`)
      .join("")
    } </select>
    < button class="go-btn" type = "submit" > GO </button>
      </form>${links([{ label: "schedule", href: "#" }], "link-list compact")}`;
}

function left(): string {
  return `<aside class="col">
    ${panel("getting around", links(leftColumn.gettingAround, "nav-list"), "")}
    ${panel("schedule", channelPicker())}
    ${panel(
    "search site for...",
    `<form class="field-row" data-noop>
         <input type="text" aria-label="Search" />
         <button class="go-btn" type="submit">SEARCH</button>
       </form>${links(leftColumn.searchLinks, "link-list compact")}`,
  )}
    ${panel("be part of", links(leftColumn.beAPart))}
    ${asciiPanel(asciiBlock.title, asciiBlock.art)}
  </aside>`;
}

function right(): string {
  return `<aside class="col">
    ${panel("schedule", channelPicker())}
    ${panel(
    "current shows",
    links(rightColumn.currentShows) +
    links([{ label: rightColumn.moreShowsLabel, href: "#" }]),
  )}
    ${panel(
    "more presenters",
    links(rightColumn.presenters) +
    links([{ label: rightColumn.morePresentersLabel, href: "#" }]),
  )}
  </aside>`;
}

function main(): string {
  const [a, b] = article.promoLines;
  const features = article.features
    .map(
      (f, i) => `
      <div class="feature">
        <div class="feature-label">${esc(f.label)}</div>
        <div class="feature-body">
          ${placeholder(36, 36, ((i % 3) + 1) as 1 | 2 | 3, f.label)}
          <a href="${esc(f.href)}">${esc(f.text)}</a>
        </div>
      </div>`,
    )
    .join("");

  const body = `
    <h1 class="page-title">${esc(site.title)}</h1>
    <div class="intro">
      <div class="promo" aria-hidden="true"><div>${esc(a)}<br /><span>${esc(b)}</span></div></div>
      <h2 class="headline">${esc(article.headline)}</h2>
    </div>
    <div class="story">
      <div class="story-side">
        ${placeholder(110, 62, 1, "Cast photo")}
        ${placeholder(110, 62, 2, "Portrait")}
        <div class="callout">${esc(article.callout)}</div>
      </div>
      <div>${article.story.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
    </div>
    ${features}
    <div class="media">
      <div class="media-bar"><span>${esc(article.media.title)}</span></div>
      <div class="media-row">
        ${playIcon()}
        <a href="${esc(article.media.href)}">${esc(article.media.text)}</a>
      </div>
      <hr />
    </div>`;

  const taste = `
    <h3>IN SHOWS:</h3>${links(teaser.inShows)}
    <h3>IN NEWS:</h3>${links(teaser.inNews)}`;

  return `<main class="col">
    ${panel("shows", body, "main-body")}
    <div class="teaser">${panel(teaser.title, taste)}</div>
  </main>`;
}

function footerBar(): string {
  return `<footer class="footer">${footer
    .map((col) => links(col, "link-list"))
    .join("")}</footer>`;
}

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("#app element not found");

app.innerHTML = `<div class="page">
  ${header()}
</div>`;

// <div class="layout">${left()}${main()}${right()}</div>
// ${footerBar()}

// Demo forms do nothing - remove this once you wire up real behavior.
app.querySelectorAll<HTMLFormElement>("form[data-noop]").forEach((f) =>
  f.addEventListener("submit", (e) => e.preventDefault()),
);
