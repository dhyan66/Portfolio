import { ArrowDown, FileText, MapPin } from "lucide-react";

// The roles you're applying for. Shown under your name and in the page title/OG tags
// (keep index.html in sync if you change it).
const TARGET_ROLE = "Junior Developer · Data Analyst";

// TODO(dhyan): when and how you can start, e.g.
//   "Available for full-time roles from May 2027"
//   "Open to internships and co-op, Summer 2027"
// Left null it is hidden on the live site (and flagged under `npm run dev`).
const AVAILABILITY = null;

const LOCATION = "Halifax, NS";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20"
    >
      <div className="container max-w-4xl mx-auto text-center z-10">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="opacity-0 animate-fade-in">Hi, I&apos;m</span>{" "}
            <span className="text-primary opacity-0 animate-fade-in-delay-1">
              Dhyan
            </span>{" "}
            <span className="opacity-0 animate-fade-in-delay-2">Aaran</span>
          </h1>

          <p className="text-xl md:text-2xl font-semibold text-balance opacity-0 animate-fade-in-delay-2">
            {TARGET_ROLE}
          </p>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in-delay-3">
            Applied Computer Science student at Dalhousie University, building
            clean web apps and turning data into clear, useful insights.
          </p>

          <ul className="flex flex-wrap items-center justify-center gap-3 text-sm opacity-0 animate-fade-in-delay-3">
            {AVAILABILITY ? (
              <li className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-medium">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-500"
                  aria-hidden="true"
                />
                {AVAILABILITY}
              </li>
            ) : (
              import.meta.env.DEV && (
                <li className="rounded border border-dashed border-amber-500 px-2 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-300">
                  TODO(dhyan): set AVAILABILITY in HeroSection.jsx
                </li>
              )
            )}
            <li className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1">
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
              {LOCATION}
            </li>
          </ul>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 opacity-0 animate-fade-in-delay-4">
            <a href="#projects" className="cosmic-button">
              View My Work
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Résumé (PDF)
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center animate-bounce"
      >
        <span className="text-sm text-muted-foreground mb-2">Scroll</span>
        <ArrowDown className="h-5 w-5 text-primary" aria-hidden="true" />
      </a>
    </section>
  );
};
