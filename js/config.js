// Site-wide settings that don't depend on the language.

// Shell prompt shown before every terminal command. Change it here only.
const PROMPT = "~/armspace-creator $";

// "user@host" shown in the title bar, neofetch and the preview images.
const HOST = "sirak@armspace";

// Terminal sections, in page order: the command typed for each section and the
// "file" name shown in the title bar and status bar while it's on screen.
const SECTIONS = [
  { id: "summary", command: "whoami", file: "whoami" },
  { id: "story", command: "cat story.md", file: "story.md" },
  { id: "projects", command: "ls -l projects/", file: "projects/" },
  { id: "next", command: "cat next.md", file: "next.md" },
  { id: "about", command: "neofetch", file: "neofetch" },
];

// Typing animation speeds, in milliseconds. The first visit uses these;
// repeat visits divide every delay by repeatSpeedup (2 = twice as fast).
const TYPING = { charDelay: 38, lineDelay: 55, pauseAfterCommand: 220, repeatSpeedup: 2 };

// Time zone for the clock in the status bar.
const TIME_ZONE = "Asia/Yerevan";

// Public address of the site (used by the build for canonical links, sitemap, JSON-LD).
const SITE_URL = "https://creator.armspace.am";

// Projects whose links get UTM tags, so their own analytics shows visits from this page.
// Only useful for projects that have analytics. The visible address stays clean.
const TRACKED_PROJECTS = ["Armlytic"];
const UTM = { utm_source: "armspace-creator", utm_medium: "website" };

// The word "armspace" in the intro links here.
const ARMSPACE_URL = "https://armspace.am";

// `sudo <command>` opens the address. Suggested as highlighted buttons in the shell.
const SUDO_COMMANDS = [
  { command: "play tarbar", name: "TarBar", url: "https://tarbar.armspace.am" },
  { command: "use armlytic", name: "Armlytic", url: "https://app.armlytic.am/signup" },
  { command: "review armlytic", name: "Armlytic", url: "https://armlytic.am" },
  { command: "visit armspace", name: "Armspace", url: ARMSPACE_URL },
];

// Boot intro: full on the first visit, short (ASCII name only) on repeat visits.
const INTRO = { lineDelay: 110, scrambleMs: 650, holdMs: 350, repeatScrambleMs: 300, repeatHoldMs: 100, fadeMs: 220 };

// Generic ASCII portrait in the whoami section. Set to false to drop it.
const SHOW_PORTRAIT = true;

// Color themes: the first one is the default. Switch with the [theme] button or `theme <name>`.
const THEMES = ["github", "darcula", "dracula", "light", "matrix"];

const LANGS = ["hy", "ru", "en"];
const DEFAULT_LANG = "hy";

// Contact links, same in every language. Labels are what's shown on the page.
const CONTACTS = [
  { type: "email", label: "sirak.grigoryan.1993@gmail.com", url: "mailto:sirak.grigoryan.1993@gmail.com" },
  { type: "telegram", label: "@sirogrig", url: "https://t.me/sirogrig" },
  { type: "linkedin", label: "linkedin.com/in/sirak-grigoryan-78a047204", url: "https://www.linkedin.com/in/sirak-grigoryan-78a047204/" },
];

// Clickable example commands under the interactive shell (typed out, then run).
const SHELL_EXAMPLES = ["help", "contact", "theme darcula"];
