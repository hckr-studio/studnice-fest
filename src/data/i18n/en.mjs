// Anglické texty webu (/en/).
// Jen texty – fakta (termín, ročník, ceny, lineup, odkazy…) se berou
// z src/data/global.mjs (parametr `data`), takže se tu nikdy nepřepisují.
// Český protějšek: src/data/i18n/cs.mjs.

const ordinal = (n) => {
  const suffix =
    n % 100 >= 11 && n % 100 <= 13
      ? "th"
      : ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] ?? "th");
  return `${n}${suffix}`;
};

export default (data) => ({
  lang: "en",
  locale: "en",
  ogLocale: "en_GB",
  // Jazyk pro typografii (uvozovky apod.)
  typoLocale: "en",
  homeUrl: "/en/",
  infoUrl: "/en/info/",
  // Anglická verze předprodeje NFCtron – odvozená z tickets.url v global.mjs
  // (https://tickets.nfctron.com/en/event/…)
  ticketsUrl: data.tickets.url.replace(
    "://tickets.nfctron.com/",
    "://tickets.nfctron.com/en/"
  ),

  header: {
    logoTitle: "Go to the home page",
    menuTitle: "Open navigation menu"
  },
  // when: "info" / "lineup" = only shown with info.visible / lineup.visible
  nav: [
    { href: "/en/", label: "Home" },
    { href: "/en/info/", label: "Good to know", when: "info" },
    { href: "/en/#vystoupi", label: "Line-up" },
    { href: "/en/#vstupenky", label: "Tickets" },
    { href: "/en/#harmonogram", label: "Schedule", when: "lineup" },
    { href: "/en/#mapa", label: "Map" },
    { href: "/galerie/", label: "Photo gallery" },
    { href: "/historie/", label: "History (in Czech)" },
    { href: "#kontakt", label: "Contact" }
  ],
  switchLang: { lang: "cs", label: "Česky", title: "Česká verze" },

  // Texts that the Czech version keeps in global.mjs (hero, vibe, lineup)
  hero: {
    heading: "",
    text: `The festival's ${ordinal(data.event.edition)} edition`,
    cta: "Get your tickets",
    footer: data.hero.footer
  },
  vibe: {
    heading: "A small festival with big energy",
    text: "",
    video: {
      title: "Studnice Fest aftermovie",
      caption: "Aftermovie from last year's edition"
    }
  },
  lineupHeading: `Playing at the ${ordinal(data.event.edition)} edition`,
  moreSoon: data.lineup.moreSoon ? "and more coming soon…" : "",
  stages: {
    main: "Main stage",
    outlook: "Na Vyhlídce stage",
    tent: "Kids' tent"
  },
  description: `Studnice Fest is back! A summer music festival in the woods near Hlinsko, Czech Republic – ${data.dateRange("en")}.`,

  home: {
    heroLabel: "Introduction",
    info: {
      heading: "Good to know",
      text: `<p>Getting there, camping, food, paying on site – we've put
            everything you need to know on one page.</p>`,
      cta: "Read more"
    },
    schedule: {
      heading: "Schedule",
      text: `Music plays on three stages&nbsp;&ndash; the main stage, the
          “Na Vyhlídce” stage and the kids'&nbsp;tent.`
    }
  },

  tickets: {
    heading: "Tickets",
    intro: ({ url }) =>
      `Tickets for ${data.dateRange("en")} are on sale now
          at&nbsp;<a href="${url}">NFCtron</a>.`,
    onsite: "On site",
    days: (n) => `${n}-day`,
    // Two lines on the card, like the Czech „3. vlna vstupenek“
    wave: (n) => `${ordinal(n)}&nbsp;ticket release`,
    single: "&nbsp;admission&nbsp;<br>&nbsp;",
    buy: "Buy",
    soldOut: "Sold out",
    parking: "Parking",
    currency: "CZK",
    free: (height) =>
      `Free entry for children under ${height}&nbsp;cm, residents of Studnice and holders of a ZTP disability card.`
  },

  map: {
    heading: "Map",
    text: (
      year
    ) => `Studnice Fest ${year} takes place at its usual home, the Cihelka
        grounds <strong>(A)</strong> on the edge of Hlinsko v&nbsp;Čechách. Parking
        <strong>(P)</strong> and camping <strong>(S)</strong> are right next to
        the grounds.`,
    venue: "Cihelka festival grounds",
    parking: "Parking",
    tents: "Camping"
  },

  info: {
    title: "Practical information",
    heading: "Good to know",
    lead: "Everything you should know before heading to Studnice.",
    tocLabel: "On this page",
    text: "en/info/text.md",
    toc: [
      ["tickets", "Tickets"],
      ["getting-there", "Getting there"],
      ["parking-and-camping", "Parking and camping"],
      ["paying-at-the-festival", "Paying at the festival"],
      ["entry-and-rules", "Entry and rules"],
      ["food-and-drink", "Food and drink"],
      ["weather-and-swimming", "Weather and swimming"],
      ["stages-and-kids-tent", "Stages and kids' tent"],
      ["mapa", "Map"]
    ],
    weekdays: [
      "",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ]
  }
});
