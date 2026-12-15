// Project case studies, in display order.
//
// Rules for this file:
// - Only state what is true and can be backed up in an interview.
// - Anything unknown is `null` with a `TODO(dhyan)` comment. Empty fields are
//   hidden on the live site, and shown as a "TODO" badge when running
//   `npm run dev`, so gaps are easy to spot and never ship as placeholder text.
// - `stack` names must match keys in src/lib/techIcons.js to get a logo
//   (anything else still shows as a text chip). The Skills section also uses
//   these names to list which projects used each skill.
//
// Search the codebase for "TODO(dhyan)" to find everything that needs input.

export const projects = [
  {
    slug: "dal-tutor",
    title: "DAL Tutor",
    label: "Team project · CSCI 3130, Winter 2025",
    // Written from the app's features in the repo. TODO(dhyan): confirm or reword.
    problem:
      "Dalhousie students needed one place to find tutorials, sign up and pay, and tutors needed a way to post sessions and see who registered.",
    // TODO(dhyan): what did YOU build on this team? (e.g. which features, tests,
    // CI work). Group-project roles are the first thing interviewers ask about.
    role: null,
    stack: [
      "Java",
      "Android",
      "Firebase",
      "Google Maps",
      "PayPal",
      "JUnit",
      "GitLab CI",
    ],
    // TODO(dhyan): the previous card listed Spring Boot, MySQL and "KPI-style
    // reporting". None of these appear in the GitHub repo (it's an Android +
    // Firebase app). Add them back only if they were part of the project.
    result:
      "Android app with student and tutor dashboards, tutorial search and registration, a map of tutorial locations, PayPal checkout and tutor reviews, covered by unit and Espresso/UI Automator tests running in GitLab CI.",
    // TODO(dhyan): add a real screenshot of the app (e.g. public/projects/dal-tutor.png,
    // ~16:9) and set { src, alt } here. Until then a neutral placeholder is shown.
    image: null,
    links: {
      demo: null,
      code: "https://github.com/dhyan66/DAL-Tutor-APP",
    },
  },
  {
    slug: "football-analysis",
    title: "Football Player Database Analysis",
    label: "Course assignment",
    problem:
      "Model a football league (clubs, players, matches and goals) as a relational database, then answer questions about it with SQL.",
    // TODO(dhyan): confirm this was solo work, and add anything else you did.
    role: "Designed the schema and wrote the queries.",
    // TODO(dhyan): Tableau and Excel were on the previous card but the repo only
    // contains the SQL. Keep them only if you built a dashboard/workbook, and add
    // a screenshot of it if you can.
    stack: ["MySQL", "Tableau", "Excel"],
    result:
      "A four-table MySQL schema with primary and foreign keys, sample data, and queries using joins and GROUP BY, such as goals scored per player.",
    image: {
      src: "projects/football-schema.svg",
      alt: "Database diagram: Club, Player, Matches and Goal tables. Player links to Club; Matches links to Club twice, as home and away; Goal links to Player and Matches.",
    },
    links: {
      demo: null,
      code: "https://github.com/dhyan66/football-database",
    },
  },
  {
    slug: "3rdarc",
    title: "3rdArc Productions",
    // TODO(dhyan): is this client work, freelance, or a personal project? Add a label.
    label: null,
    problem:
      "A photography studio needed a portfolio site that shows its work by category: Portraits, Life Unscripted and People & Passion.",
    // TODO(dhyan): describe your role (design? build? content? client contact?).
    role: null,
    // From the live site's build output. TODO(dhyan): confirm (React?) and complete.
    stack: ["Vite", "Vanta.js"],
    // TODO(dhyan): an outcome, e.g. "client launched it and uses it for bookings".
    // Note: the live site's meta tags still say "Jamie Rodriguez" (template text?).
    result: null,
    image: {
      src: "projects/3rdarc.png",
      alt: "Screenshot of the 3rdArc Productions site: logo, gallery navigation and a row of portrait photos.",
    },
    links: {
      demo: "https://3rdarcproductions.netlify.app/",
      // TODO(dhyan): github.com/dhyan66/3rdARC returns 404 (private or deleted).
      // Make it public and put the URL back, or leave it out.
      code: null,
    },
  },
  {
    slug: "portfolio",
    title: "Portfolio Website",
    label: "Personal project",
    problem:
      "A single place for recruiters to see my projects and skills and get in touch.",
    // TODO(dhyan): describe your role honestly. The project folder name suggests
    // it started from a React + Tailwind portfolio template; say what you changed
    // or added (e.g. "Customised a template: ...").
    role: null,
    stack: ["React", "Vite", "Tailwind CSS", "Radix UI", "Netlify"],
    // TODO(dhyan): an outcome, e.g. a Lighthouse score you measured yourself.
    result: null,
    image: {
      src: "projects/portfolio.png",
      alt: "Screenshot of this portfolio's dark-mode hero section: “Hi, I'm Dhyan Aaran” on a starry background.",
    },
    links: {
      demo: "https://portfolio-dhyan-aaran.netlify.app/",
      code: "https://github.com/dhyan66/Portfolio",
    },
  },
  {
    slug: "apple-clone",
    title: "Apple Website Clone",
    label: "Practice clone",
    practice: true,
    problem:
      "Practice project: recreate Apple's iPhone 15 Pro product page to learn scroll-driven animation and 3D models in React.",
    // TODO(dhyan): was this built by following a tutorial/course? If so, say so
    // here (e.g. "Followed a GSAP course, then ..."). Interviewers will ask.
    role: null,
    stack: ["React", "Vite", "GSAP", "Three.js", "Tailwind CSS"],
    result: null,
    image: {
      src: "projects/apple-clone.png",
      alt: "Screenshot of the Apple website clone: the iPhone 15 Pro hero over the word “Titanium” on black.",
    },
    links: {
      demo: "https://dhyanaaple.netlify.app/",
      code: "https://github.com/dhyan66/Apple_Website_Clone",
    },
  },
];
