// All the text on the site lives here: edit this file to update it.

export const cvPath = "/Milo_Restelli_CV.pdf";

export const links = [
  { label: "email", href: "mailto:milo.restelli@gmail.com" },
  { label: "linkedin", href: "https://www.linkedin.com/in/milorestelli/" },
  { label: "cv.pdf", href: cvPath },
];

// shown on /about: jobs only, the rest is in the PDF
export const career = [
  { when: "2025 — now", role: "Software Engineer", where: "Bit S.p.A." },
  { when: "2024 — 2025", role: "Software Engineer", where: "LC Service" },
  { when: "2022 — 2024", role: "Junior Software Engineer", where: "Brain Management" },
];

// "uses" page
export const uses: { title: string; items: { name: string; href?: string; note: string }[] }[] = [
  {
    title: "editors",
    items: [
      { name: "IntelliJ IDEA", href: "https://www.jetbrains.com/idea/", note: "Java and Scala, at work and at home" },
      { name: "Zed", href: "https://zed.dev", note: "fast editor for everything else" },
    ],
  },
  {
    title: "ai",
    items: [
      { name: "Claude Code", href: "https://claude.com/claude-code", note: "coding agent in the terminal" },
      { name: "Claude", href: "https://claude.ai", note: "desktop app" },
    ],
  },
  {
    title: "terminal",
    items: [
      { name: "Ghostty", href: "https://ghostty.org", note: "terminal, with zsh" },
      { name: "Fira Code Nerd Font", href: "https://www.nerdfonts.com", note: "font for the terminal" },
    ],
  },
  {
    title: "apps",
    items: [
      { name: "Crest", note: "browser" },
      { name: "Proton Pass", href: "https://proton.me/pass", note: "password manager" },
      { name: "Vicinae", note: "launcher" },
      { name: "Spotify", href: "https://spotify.com", note: "music" },
      { name: "Signal", href: "https://signal.org", note: "messaging" },
      { name: "BetterDisplay", href: "https://github.com/waydabber/BetterDisplay", note: "display settings" },
      { name: "Little Snitch", href: "https://www.obdev.at/products/littlesnitch/", note: "network monitor" },
    ],
  },
  {
    title: "hardware",
    items: [
      { name: "MacBook Pro M5", note: "16 GB" },
      { name: "Logitech MX Mechanical Mini", note: "keyboard" },
      { name: "ProtoArc EM11", note: "vertical mouse" },
      { name: "AirPods", note: "headphones" },
    ],
  },
];
