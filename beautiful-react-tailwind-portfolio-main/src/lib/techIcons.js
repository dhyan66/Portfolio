// Single source of truth for technology logos.
//
// All logos are stored locally in src/assets/icons (brand-coloured SVGs from
// simple-icons v9, CC0). Vite fingerprints and bundles them, so nothing is
// hotlinked from third-party CDNs and they can't break if a CDN changes.
//
// `dark: true` marks near-black logos that would disappear on the dark theme;
// they get rendered white in dark mode.

const files = import.meta.glob("../assets/icons/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});

const icon = (slug) => files[`../assets/icons/${slug}.svg`];

const registry = {
  "HTML/CSS": { slug: "html5" },
  JavaScript: { slug: "javascript" },
  React: { slug: "react" },
  PHP: { slug: "php" },
  Java: { slug: "openjdk" },
  "Spring Boot": { slug: "springboot" },
  MySQL: { slug: "mysql" },
  Python: { slug: "python" },
  Excel: { slug: "microsoftexcel" },
  Tableau: { slug: "tableau" },
  "Power BI": { slug: "powerbi" },
  "Looker Studio": { slug: "looker" },
  "Google Analytics": { slug: "googleanalytics" },
  GitHub: { slug: "github", dark: true },
  Jira: { slug: "jira" },
  "Microsoft Office": { slug: "microsoftoffice" },
  SharePoint: { slug: "microsoftsharepoint" },
  "VS Code": { slug: "visualstudiocode" },
  Firebase: { slug: "firebase" },
  PayPal: { slug: "paypal", dark: true },
  Vite: { slug: "vite" },
  "Tailwind CSS": { slug: "tailwindcss" },
  Android: { slug: "android" },
  "Google Maps": { slug: "googlemaps" },
  "Three.js": { slug: "threedotjs", dark: true },
  JUnit: { slug: "junit5" },
  "GitLab CI": { slug: "gitlab" },
  Netlify: { slug: "netlify" },
  "Radix UI": { slug: "radixui", dark: true },
};

/** Returns { src, dark } for a technology name, or null if there is no logo. */
export const getTechIcon = (name) => {
  const entry = registry[name];
  if (!entry) return null;
  const src = icon(entry.slug);
  return src ? { src, dark: Boolean(entry.dark) } : null;
};

/** Tailwind classes that make near-black logos visible on the dark theme. */
export const darkLogoClasses = "dark:brightness-0 dark:invert";
