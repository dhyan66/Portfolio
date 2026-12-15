import { useState } from "react";
import { cn } from "@/lib/utils";
import { projects } from "@/data/projects";
import { TechLogo } from "./TechIcons";

// `icon`  — key in src/lib/techIcons.js
// `stack` — project stack names (src/data/projects.js) that count as using this
//           skill. "Used in" links are computed from it, so they stay in sync
//           with the case studies automatically.
//
// Skills with no matching project simply show no "Used in" line.
// TODO(dhyan): if you used any of those in a job, course or project not listed
// here (e.g. Python, Power BI, Spring Boot), add that project to projects.js.
const skills = [
  // Development
  {
    name: "HTML/CSS",
    category: "development",
    icon: "HTML/CSS",
    stack: ["React", "Vite", "Tailwind CSS"],
  },
  {
    name: "JavaScript",
    category: "development",
    icon: "JavaScript",
    stack: ["JavaScript", "React", "Vite"],
    featured: true,
  },
  {
    name: "React",
    category: "development",
    icon: "React",
    stack: ["React"],
    featured: true,
  },
  { name: "PHP", category: "development", icon: "PHP" },
  {
    name: "Java",
    category: "development",
    icon: "Java",
    stack: ["Java"],
    featured: true,
  },
  { name: "Spring Boot", category: "development", icon: "Spring Boot" },

  // Data & Analytics
  {
    name: "SQL / MySQL",
    category: "data",
    icon: "MySQL",
    stack: ["MySQL"],
    featured: true,
  },
  {
    name: "Python (pandas, NumPy)",
    category: "data",
    icon: "Python",
    featured: true,
  },
  {
    name: "Excel",
    category: "data",
    icon: "Excel",
    stack: ["Excel"],
    featured: true,
  },
  { name: "Tableau", category: "data", icon: "Tableau", stack: ["Tableau"] },
  { name: "Power BI", category: "data", icon: "Power BI" },
  { name: "Looker Studio", category: "data", icon: "Looker Studio" },
  { name: "Google Analytics", category: "data", icon: "Google Analytics" },

  // Tools
  { name: "Git / GitHub", category: "tools", icon: "GitHub", featured: true },
  { name: "Jira / Confluence", category: "tools", icon: "Jira" },
  {
    name: "Microsoft Office (Teams, Outlook)",
    category: "tools",
    icon: "Microsoft Office",
  },
  { name: "SharePoint", category: "tools", icon: "SharePoint" },
  { name: "VS Code", category: "tools", icon: "VS Code", featured: true },
];

const categories = [
  { key: "all", label: "All" },
  { key: "development", label: "Development" },
  { key: "data", label: "Data" },
  { key: "tools", label: "Tools" },
];

const projectsUsing = (skill) =>
  skill.stack
    ? projects.filter((project) =>
        project.stack.some((tech) => skill.stack.includes(tech))
      )
    : [];

const SkillBadge = ({ skill, size = "md" }) => (
  // Decorative: the skill name is always shown as text next to it.
  <span
    className={cn(
      "inline-flex shrink-0 items-center justify-center rounded-full bg-primary/10",
      size === "sm" ? "h-6 w-6" : "h-9 w-9"
    )}
    aria-hidden="true"
  >
    <TechLogo
      name={skill.icon}
      className={size === "sm" ? "h-3.5 w-3.5" : "h-5 w-5"}
    />
  </span>
);

const SkillCard = ({ skill }) => {
  const usedIn = projectsUsing(skill);

  return (
    <li className="rounded-lg border border-border bg-card/70 p-4 text-left shadow-xs">
      <div className="flex items-center gap-3">
        <SkillBadge skill={skill} />
        <h4 className="font-semibold text-sm">{skill.name}</h4>
      </div>

      {usedIn.length > 0 && (
        <div className="mt-3 text-xs">
          <span className="sr-only">{skill.name} was used in: </span>
          <span aria-hidden="true" className="mr-1">
            Used in:
          </span>
          <ul className="inline">
            {usedIn.map((project, i) => (
              <li key={project.slug} className="inline">
                <a
                  href={`#project-${project.slug}`}
                  className="font-medium text-primary underline-offset-2 hover:underline"
                >
                  {project.title}
                </a>
                {i < usedIn.length - 1 && ", "}
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
};

const SkillGrid = ({ items }) => (
  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    {items.map((skill) => (
      <SkillCard key={skill.name} skill={skill} />
    ))}
  </ul>
);

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const featuredSkills = skills.filter((skill) => skill.featured);

  const visibleGroups = categories
    .filter((category) => category.key !== "all")
    .filter(
      (category) =>
        activeCategory === "all" || category.key === activeCategory
    )
    .map((category) => ({
      ...category,
      items: skills.filter((skill) => skill.category === category.key),
    }));

  return (
    <section
      id="skills"
      className="py-24 px-4 relative bg-gradient-to-b from-secondary/40 via-background to-background"
    >
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary"> Skills</span>
        </h2>

        {featuredSkills.length > 0 ? (
          <div className="mb-10">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide">
              Top skills
            </h3>
            <ul className="flex flex-wrap justify-center gap-2">
              {featuredSkills.map((skill) => (
                <li
                  key={skill.name}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs shadow-xs"
                >
                  <SkillBadge skill={skill} size="sm" />
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div
          className="flex flex-wrap justify-center gap-2 mb-8"
          role="group"
          aria-label="Filter skills by category"
        >
          {categories.map((category) => (
            <button
              key={category.key}
              type="button"
              aria-pressed={activeCategory === category.key}
              onClick={() => setActiveCategory(category.key)}
              className={cn(
                "px-3 py-1.5 rounded-full text-sm font-medium transition-colors duration-300 border",
                activeCategory === category.key
                  ? "bg-primary-strong text-primary-foreground border-primary-strong"
                  : "bg-card text-foreground hover:bg-primary/10 border-border"
              )}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="space-y-8">
          {visibleGroups.map((group) => (
            <div key={group.key}>
              <h3 className="mb-3 text-left text-xs font-semibold uppercase tracking-wide">
                {group.label}
              </h3>
              <SkillGrid items={group.items} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
