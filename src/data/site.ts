// All the text on the site lives here: edit this file to update it.

export const cvPath = "/Milo_Restelli_CV.pdf";

export const links = [
  { label: "email", href: "mailto:milo.restelli@gmail.com" },
  { label: "github/", href: "https://github.com/mylo17", dir: true },
  { label: "telegram", href: "https://t.me/WeLoveYouMylo" },
  { label: "cv.pdf", href: cvPath },
];

// shown on /about: jobs only, the rest is in the PDF
export const career = [
  { when: "2025 — now", role: "Software Engineer", where: "Bit S.p.A." },
  { when: "2024 — 2025", role: "Software Engineer", where: "LC Service" },
  { when: "2022 — 2024", role: "Junior Software Engineer", where: "Brain Management" },
];

// full "uses" page
export const uses: { title: string; items: { name: string; href?: string; note: string }[] }[] = [
  {
    title: "development",
    items: [
      { name: "Visual Studio Code", href: "https://code.visualstudio.com", note: "my all-round editor. Config and extensions in my gists" },
      { name: "Eclipse", href: "https://eclipse.org", note: "for the bigger Java projects VS Code doesn't handle well" },
      { name: "Windows Terminal", href: "https://github.com/microsoft/terminal", note: "best terminal on Windows" },
    ],
  },
  {
    title: "apps",
    items: [
      { name: "Firefox", href: "https://www.mozilla.org/firefox/", note: "privacy-focused browsing, with DuckDuckGo" },
      { name: "Chrome", href: "https://google.com/chrome", note: "fast and polished" },
      { name: "Bitwarden", href: "https://bitwarden.com", note: "open-source password manager, self-hostable" },
      { name: "Logseq", href: "https://logseq.com", note: "open-source notes, Roam-style" },
      { name: "Spotify", href: "https://spotify.com", note: "music" },
    ],
  },
  {
    title: "hardware",
    items: [
      { name: "Drevo Tyrfing V2", note: "keyboard, Outemu brown switches" },
      { name: "Aukey GM-F4", note: "mouse" },
      { name: "Custom PC", note: "Ryzen 5 2600, 16 GB Corsair Vengeance, Radeon RX 550" },
    ],
  },
];
