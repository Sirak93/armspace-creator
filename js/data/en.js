// Page content, English.
// hy.js and ru.js must have exactly the same structure (check: node scripts/check-data.mjs).
const DATA_EN = {
  title: "Sirak Grigoryan — creator of armspace",
  // Search results and link previews.
  metaDescription: "Who makes armspace: apps that help people work, and games to play for fun. Armlytic, Armstock, TarBar.",

  ui: {
    projectsNote: "My personal projects, built end to end",
    open: "open",
    statusLabel: "status",
    usedByLabel: "used by",
    city: "Yerevan",
    notFound: { message: "This page doesn't exist, but armspace does.", back: "Back to the main page" },
    boot: [
      "Mounting /ideas",
      "Loading projects: armlytic, tarbar, armstock",
      "Starting games.service",
      "Starting sirak.service",
    ],
    shell: {
      title: "bash — interactive",
      openProject: "open a project:",
      try: "try:",
      hint: "Type `help` and press Enter.",
      helpHeader: "Available commands:",
      commands: {
        help: "show this list",
        whoami: "about me",
        story: "why armspace exists",
        projects: "my projects",
        next: "what is coming next",
        neofetch: "armspace in short",
        contact: "how to reach me",
        lang: "lang hy | ru | en: switch language",
        theme: "theme github | darcula | dracula | light | matrix",
        clear: "clear the screen",
        sudo: "open a project: play tarbar | use armlytic | review armlytic | visit armspace",
      },
      notFound: "command not found: {cmd}. Type `help`.",
      langDone: "language: {lang}",
      langUsage: "usage: lang hy | ru | en",
      themeDone: "theme: {theme}",
      themeUsage: "usage: theme github | darcula | dracula | light | matrix",
      sudoPassword: "[sudo] password for guest:",
      sudoGranted: "Permission granted. Opening {name}…",
      sudoDenied: "guest is not in the sudoers file. This incident will be reported.",
      rmrf: "Nice try. This page is read-only.",
      exit: "There is no exit. But there is a game: `sudo play tarbar`",
      contactTitle: "Contacts:",
    },
    sections: {
      summary: "About me",
      story: "Story",
      projects: "Projects",
      next: "Coming next",
      about: "armspace in short",
    },
    // Shown while `story` or `next` below has no items.
    empty: {
      story: "The story isn't written yet. It will be here soon.",
      next: "The list is empty for now. It will be here soon.",
    },
  },

  name: "Sirak Grigoryan",
  role: "Creator of armspace",
  location: "Yerevan, Armenia",
  summary: "Hi, I'm Sirak. armspace is where I turn my ideas into real things: apps that help people work, and games to play for fun.",

  // Paragraphs of the story.
  story: [
    "armspace started with a simple wish: to make apps and games that people really need.",
    "I studied physics and mathematics, then moved into programming. What I love most is the moment when an idea becomes real and people start using it.",
    "That's how Armlytic, Armstock and TarBar came about: one helps businesses listen to their customers and improve, another keeps track of stock, and the third is simply a fun game.",
    "armspace is the place where all of this comes together, and where my next ideas will appear.",
  ],

  projects: [
    {
      name: "Armspace",
      url: "https://armspace.am",
      logo: "/images/projects/armspace.svg",
      links: [],
      status: "active",
      usedBy: null,
      description: "A home of apps and games from Armenia: Armlytic, TarBar and Armstock in one place.",
    },
    {
      name: "Armlytic",
      url: "https://armlytic.am",
      logo: "/images/projects/armlytic.svg",
      links: [],
      status: "active",
      usedBy: "real clients",
      description: "Surveys for businesses. A company makes a survey in three languages, shares it by link, QR code, email or social media, and sees the results live.",
    },
    {
      name: "TarBar",
      url: "https://tarbar.armspace.am",
      logo: "/images/projects/tarbar.svg",
      links: [{ label: "Play in Telegram", url: "https://t.me/TarBarBot/tarbar" }],
      status: "active",
      usedBy: "real players",
      description: "A word puzzle game in three languages. Play it in the browser or right inside Telegram.",
    },
    {
      name: "Armstock",
      url: "https://stock.armspace.am",
      logo: "/images/projects/armstock.svg",
      links: [],
      status: "active",
      usedBy: "real clients",
      description: "Stock keeping for businesses: what came in, what went out and what is left. It also works out how much of each ingredient a recipe needs for any number of people.",
    },
  ],

  // Lines of the "coming next" list.
  next: [
    "Free online tools",
    "New games",
    "New apps that it's too early to talk about",
  ],

  // Rows of the neofetch card.
  about: [
    { label: "Creator", value: "Sirak Grigoryan" },
    { label: "City", value: "Yerevan" },
    { label: "Apps", value: "Armlytic, Armstock" },
    { label: "Games", value: "TarBar" },
    { label: "Languages", value: "Armenian, Russian, English" },
  ],
};
