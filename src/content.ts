// ===========================================================================
// CONTENT - edit text, links and menus here. Colors live in src/theme.css.
// ===========================================================================

export interface LinkItem {
  label: string;
  href: string;
}

export interface Story {
  paragraphs: string[];
}

export const site = {
  name: "Lucas Greenwood",
  tagline: "site in the net of sites",
  title: "xxxx",
  // breadcrumb: [
  //   { label: "Home", href: "#" },
  //   { label: "Shows And Presenters Homepage", href: "#" },
  //   { label: "The Moonbeams", href: "#" },
  // ] as LinkItem[],
  adSlots: ["ad", "ad"],
};

export const leftColumn = {
  gettingAround: [
    { label: "Home", href: "#" },
    { label: "Shows & Presenters", href: "#" },
    { label: "Video Features", href: "#" },
    { label: "Games & Competitions", href: "#" },
    { label: "The Live Lounge", href: "#" },
    { label: "Ringtones", href: "#" },
    { label: "Chat", href: "#" },
  ] as LinkItem[],
  channels: ["channel...", "Wavelength One", "Wavelength Two", "Wavelength Gold"],
  searchLinks: [
    { label: "search for tickets", href: "#" },
    { label: "search clubs listings", href: "#" },
  ] as LinkItem[],
  beAPart: [
    { label: "get our newsletter", href: "#" },
    { label: "your fansites", href: "#" },
    { label: "message boards", href: "#" },
    { label: "rate our videos", href: "#" },
  ] as LinkItem[],
};

export const rightColumn = {
  currentShows: [
    "Breaking Dawn", "Static", "Celebrity Deathmatch", "Dance Floor Cast",
    "Dismissed", "European Top 20", "Fan-Attic", "Hitlist UK", "Jackpot",
    "Wavelength At The Movies", "Wavelength Live", "The Lick",
    "The Moonbeams", "Countdown", "Undressed", "Weekend Edition",
    "Wavelength 2", "Wavelength Base", "Wavelength Dance", "Wavelength Hits",
  ].map((label): LinkItem => ({ label, href: "#" })),
  moreShowsLabel: "search more shows",
  presenters: [
    "Ada Brightwell", "Basil Moreau", "Iris Camden", "Nora Quill",
    "Russ Valentine", "Tom Garrick", "Trevor Nilsson", "Zane Lowry",
  ].map((label): LinkItem => ({ label, href: "#" })),
  morePresentersLabel: "search Presenters",
};

export const article = {
  promoLines: ["Moon", "Beams"],
  headline: "Repeats Monday, Wednesday and Friday at 10pm and Sundays from 10pm...",
  callout: "The Moonbeams have arrived!",
  story: [
    "Cults are formed to promise you hope, happiness and a quest for eternal greatness. And that is why The Moonbeams were born, stars of the best-loved sitcom in America. Over 4 MILLION viewers know it.",
    "You've watched the family argue, sulk and rearrange the furniture at midnight, and since it came to the UK you haven't been able to get enough of it.",
    "It's THE most watched and highest rated show in the history of Wavelength (yes, even higher than the reruns), and since it came over here, it has been a runaway hit.",
    "The first series may be over but The Moonbeams live on and that's why we have decided to repeat the amazingly addictive first series (just to keep you happy).",
    "Next week, we're running repeats back to back on Monday 5, Wednesday 7 and Friday 9 at 10pm with repeats of two episodes at 10pm and 11pm on Sunday. We'll keep going until we get to the end.",
    "Enjoy!",
  ],
  features: [
    { label: "microsite", text: "The Moonbeams on your Computer !!!", href: "#" },
    { label: "family photos", text: "The Moonbeam Gallery", href: "#" },
    { label: "moonbeam screensaver", text: "Download Moony... NOW", href: "#" },
  ],
  media: {
    title: "audio/video links",
    text: "Take a sneaky peek at what's in store on The Moonbeams...",
    href: "#",
  },
};

export const teaser = {
  title: "get a taste of the dark side...",
  inShows: [
    { label: "The Moonbeam Family Photos", href: "#" },
    { label: "The Moonbeams (This Page)", href: "#" },
  ] as LinkItem[],
  inNews: [
    { label: "Moony 'Falling Apart'", href: "#" },
    { label: "Moony To Sue Enfield?", href: "#" },
    { label: "Moony Rejoins Moonfest", href: "#" },
    { label: "Moony Parties With President", href: "#" },
    { label: "The Moonbeams Part 2", href: "#" },
  ] as LinkItem[],
};

export const footer: LinkItem[][] = [
  [
    { label: "Wavelength rules", href: "#" },
    { label: "other Wavelength sites", href: "#" },
  ],
  [
    { label: "how to receive Wavelength", href: "#" },
    { label: "contact Wavelength", href: "#" },
  ],
  [
    { label: "advertising", href: "#" },
    { label: "legal", href: "#" },
  ],
];

// ---------------------------------------------------------------------------
// ASCII BLOCK - paste any monospace text art between the backticks.
// Keep lines under ~24 characters for the side columns (about 80 for the
// main column). Backslashes are fine inside String.raw.
// ---------------------------------------------------------------------------
export const asciiBlock = {
  title: "ascii corner",
  art: String.raw`
         *
        ***
 ***************
   ***********
     *******
    ****-****
   ***     ***
  **         **

  now playing:
  burgundy fm
`,
};
