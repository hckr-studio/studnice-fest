// České texty webu (popisky, nadpisy, tlačítka).
// Jen texty – fakta (termín, ceny, lineup, odkazy na vstupenky…) jsou
// v src/data/global.mjs. Anglický protějšek: src/data/i18n/en.mjs.
// Texty hero, vibe a nadpis lineupu se pro češtinu berou přímo z global.mjs.

export default {
  lang: "cs",
  locale: "cs",
  ogLocale: "cs_CZ",
  homeUrl: "/",
  infoUrl: "/informace/",
  // Parametr přidaný k odkazu na NFCtron (jazyk prodejní stránky)
  ticketsQuery: "",

  header: {
    logoTitle: "Přejít na hlavní stránku",
    menuTitle: "Otevřít navigační menu"
  },
  // when: "info" / "lineup" = položka jen při info.visible / lineup.visible
  nav: [
    { href: "/", label: "Úvod" },
    { href: "/informace/", label: "Důležité informace", when: "info" },
    { href: "/#vystoupi", label: "Kdo vystoupí" },
    { href: "/novinky/", label: "Novinky" },
    { href: "/#vstupenky", label: "Vstupenky" },
    { href: "/#harmonogram", label: "Časový harmonogram", when: "lineup" },
    { href: "/informace/#mapa", label: "Mapa", when: "info" },
    { href: "/historie/", label: "Historie" },
    { href: "/galerie/", label: "Fotogalerie" },
    { href: "#kontakt", label: "Kontakt" }
  ],
  // Odkaz na druhou jazykovou verzi
  switchLang: { lang: "en", label: "English", title: "English version" },

  home: {
    heroLabel: "Úvod",
    info: {
      heading: "Důležité informace",
      text: `<p>Zajímá vás jak je to s&nbsp;dopravou, jídlem, placením a tak vůbec?
            Všechny důležité informace jsme pro vás sepsali na samostatné
            stránce.</p>`,
      cta: "Chci to vidět"
    },
    schedule: {
      heading: "Časový harmonogram",
      text: `Hudební produkce bude probíhat na třech jevištích&nbsp;&ndash; hlavní stage,
          stage „Na Vyhlídce“ a dětský&nbsp;stan.`
    },
    news: {
      heading: "Novinky",
      likes: "Líbilo se",
      all: "Zobrazit všechny novinky"
    }
  },

  tickets: {
    heading: "Vstupenky",
    // start/end = { day, month, year } (festivalDay), url = předprodej
    intro: ({ year, start, end, url }) =>
      `Vstupenky na ${year} (${start.day}.${start.month === end.month ? "" : `${start.month}.`}-${end.day}.${end.month}.) jsou již v předprodeji na&nbsp;<a
          href="${url}">NFCTron.cz</a>.`,
    onsite: "Na místě",
    days: (n) => `${n}-denní`,
    wave: (n) => `${n}.&nbsp;vlna vstupenek`,
    single: "&nbsp;vstupenka&nbsp;<br>&nbsp;",
    buy: "Koupit",
    soldOut: "Vyprodáno",
    parking: "Parkování",
    currency: "Kč",
    free: (height) =>
      `Děti do ${height}cm, obyvatelé Studnice a ZTP vstup zdarma.`
  },

  map: {
    heading: "Mapa",
    text: (
      year
    ) => `Studnice Fest ${year}&nbsp;se bude konat na tradičním místě, v&nbsp;areálu Cihelka
        <strong>(A)</strong> na okraji Hlinska v&nbsp;Čechách. V&nbsp;těsné blízkosti
        areálu budou vyhrazené prostory k&nbsp;parkování <strong>(P)</strong>
        i&nbsp;stanování <strong>(S)</strong>.`,
    venue: "Areál Cihelka",
    parking: "Parkoviště",
    tents: "Stanování"
  },

  info: {
    title: "Praktické informace",
    heading: "Důležité informace",
    lead: "Co by měl každý návštěvník vědět, než na Studnici vyrazí?",
    tocLabel: "Obsah stránky",
    text: "informace/text.md",
    // Obsah stránky – id odpovídá nadpisům v text.md
    toc: [
      ["podrobněji-ke-vstupenkám", "Podrobněji ke vstupenkám"],
      ["extra-čtvrteční-večírek", "Extra čtvrteční večírek"],
      ["doprava", "Doprava"],
      ["parkování-a-stanování", "Parkování a stanování"],
      ["platby-v-rámci-areálu", "Platby v rámci areálu"],
      ["vstup-do-areálu", "Vstup do areálu"],
      ["jídlo-a-pití", "Jídlo a pití"],
      ["počasí-a-koupání", "Počasí a koupání"],
      [
        "stage-na-vyhlídce-dětský-stan-a-doprovodný-program",
        "Stage Na vyhlídce, dětský stan a doprovodný program"
      ],
      ["mapa", "Mapa"]
    ],
    weekdays: [
      "",
      "pondělí",
      "úterý",
      "středa",
      "čtvrtek",
      "pátek",
      "sobota",
      "neděle"
    ]
  }
};
