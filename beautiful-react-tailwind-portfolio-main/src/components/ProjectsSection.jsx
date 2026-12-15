import { ArrowRight, ExternalLink, Github, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";
import { projects } from "@/data/projects";
import { TechStack } from "./TechIcons";

const toPublicUrl = (path) => `${import.meta.env.BASE_URL}${path}`;

/**
 * Shown only in `npm run dev` for fields still set to null in
 * src/data/projects.js, so missing details are obvious while editing but never
 * appear on the live site.
 */
const DevTodo = ({ children }) =>
  import.meta.env.DEV ? (
    <span className="inline-block rounded border border-dashed border-amber-500 px-2 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-300">
      TODO(dhyan): {children}
    </span>
  ) : null;

const Field = ({ label, value, todo }) => {
  if (!value && !import.meta.env.DEV) return null;
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-primary">
        {label}
      </dt>
      <dd className="mt-1 text-sm leading-relaxed">
        {value || <DevTodo>{todo}</DevTodo>}
      </dd>
    </div>
  );
};

const ProjectImage = ({ project }) => {
  if (project.image) {
    return (
      <img
        src={toPublicUrl(project.image.src)}
        alt={project.image.alt}
        className="h-full w-full object-cover object-top"
        loading="lazy"
      />
    );
  }

  // No screenshot yet: a neutral, decorative panel instead of a broken image.
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-primary/10 p-6 text-primary">
      <Smartphone className="h-12 w-12" aria-hidden="true" />
      <DevTodo>add a screenshot</DevTodo>
    </div>
  );
};

const linkClass =
  "inline-flex items-center gap-2 rounded-full border border-primary/60 px-4 py-1.5 text-sm font-medium text-primary transition-colors duration-300 hover:bg-primary/10";

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          What each project set out to do, what I did, and what came out of it.
        </p>

        <div className="space-y-10">
          {projects.map((project) => {
            const headingId = `project-${project.slug}-title`;

            return (
              <article
                key={project.slug}
                id={`project-${project.slug}`}
                aria-labelledby={headingId}
                className="scroll-mt-24 overflow-hidden rounded-lg border bg-card text-left shadow-xs md:grid md:grid-cols-5"
              >
                <div className="p-4 pb-0 md:col-span-2 md:p-6 md:pr-0">
                  <div className="aspect-video overflow-hidden rounded-md border">
                    <ProjectImage project={project} />
                  </div>
                </div>

                <div className="space-y-5 p-6 md:col-span-3 md:p-8">
                  <header className="space-y-2">
                    {project.label ? (
                      <p
                        className={cn(
                          "inline-block rounded-full px-2.5 py-0.5 text-xs font-medium",
                          project.practice
                            ? "border border-dashed border-foreground/40"
                            : "bg-primary/10 text-primary"
                        )}
                      >
                        {project.label}
                      </p>
                    ) : (
                      <DevTodo>label (client / personal / course?)</DevTodo>
                    )}
                    <h3 id={headingId} className="text-xl font-semibold md:text-2xl">
                      {project.title}
                    </h3>
                  </header>

                  <dl className="space-y-4">
                    <Field label="Problem" value={project.problem} todo="problem" />
                    <Field label="My role" value={project.role} todo="your role" />
                    <Field label="Result" value={project.result} todo="result / outcome" />
                  </dl>

                  <div>
                    <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-primary">
                      Stack
                    </h4>
                    <TechStack technologies={project.stack} />
                  </div>

                  {(project.links.demo || project.links.code) && (
                    <div className="flex flex-wrap gap-3 pt-1">
                      {project.links.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noreferrer"
                          className={linkClass}
                        >
                          <ExternalLink size={16} aria-hidden="true" />
                          Live site
                          <span className="sr-only">
                            {" "}
                            for {project.title} (opens in a new tab)
                          </span>
                        </a>
                      )}
                      {project.links.code && (
                        <a
                          href={project.links.code}
                          target="_blank"
                          rel="noreferrer"
                          className={linkClass}
                        >
                          <Github size={16} aria-hidden="true" />
                          Code
                          <span className="sr-only">
                            {" "}
                            for {project.title} on GitHub (opens in a new tab)
                          </span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            rel="noreferrer"
            href="https://github.com/dhyan66"
          >
            More on my GitHub <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
