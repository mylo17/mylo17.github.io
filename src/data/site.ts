// All the text on the site lives here: edit this file to update it.

export const cvPath = "/Milo_Restelli_CV.pdf";

export const links = [
  { label: "email", href: "mailto:milo.restelli@gmail.com" },
  { label: "github/", href: "https://github.com/mylo17", dir: true },
  { label: "telegram", href: "https://t.me/WeLoveYouMylo" },
  { label: "cv.pdf", href: cvPath },
];

export const career = [
  {
    when: "2025 — now",
    role: "Software Engineer (consultant)",
    where: "Bit S.p.A.",
    note: "Agos via Reply: moving a legacy Java system to Quarkus microservices on Kubernetes, with AWS Glue ETL jobs. Before that, BPER via GFT: Scala components for a Spark credit-limit engine.",
  },
  {
    when: "2024 — 2025",
    role: "Software Engineer (consultant)",
    where: "LC Service",
    note: "UniCredit via Reply: REST services and L2/L3 support on an internal banking platform; made key internal flows about 20% faster.",
  },
  {
    when: "2022 — 2024",
    role: "Junior Software Engineer",
    where: "Brain Management",
    note: "Backend features for the company's internal product, and part of a tool that automates code conversions.",
  },
  {
    when: "2021 — 2022",
    role: "Java Developer Programme",
    where: "Generation Italy",
    note: "480-hour software engineering bootcamp.",
  },
  {
    when: "2018 — 2023",
    role: "Computer Science",
    where: "Università degli Studi di Milano",
    note: "",
  },
];

export const stack = [
  "java", "scala", "quarkus", "spring boot", "apache camel",
  "spark", "kafka", "aws glue", "kubernetes", "docker",
];

export const languages = [
  { code: "it_IT", level: "native" },
  { code: "en_GB", level: "C1" },
  { code: "fr_FR", level: "B2" },
  { code: "de_DE", level: "B1" },
];

// short version shown on the home page
export const usesShort = [
  { key: "editor", value: "VS Code · Eclipse" },
  { key: "terminal", value: "Windows Terminal" },
  { key: "browser", value: "Firefox + DuckDuckGo · Chrome" },
  { key: "notes", value: "Logseq" },
  { key: "keyboard", value: "Drevo Tyrfing V2, Outemu browns" },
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
