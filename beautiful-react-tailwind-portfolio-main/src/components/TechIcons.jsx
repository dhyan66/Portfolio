import { cn } from "@/lib/utils";
import { darkLogoClasses, getTechIcon } from "@/lib/techIcons";

/** Logo is decorative (alt=""): the technology name is always visible text. */
export const TechLogo = ({ name, className = "h-4 w-4" }) => {
  const icon = getTechIcon(name);
  if (!icon) return null;
  return (
    <img
      src={icon.src}
      alt=""
      className={cn(className, icon.dark && darkLogoClasses)}
      loading="lazy"
    />
  );
};

/** A list of technology chips: logo (when we have one) + name. */
export const TechStack = ({ technologies, className = "" }) => {
  if (!technologies?.length) {
    return null;
  }

  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {technologies.map((tech) => (
        <li
          key={tech}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/60 px-2.5 py-1 text-xs font-medium"
        >
          <TechLogo name={tech} className="h-3.5 w-3.5" />
          {tech}
        </li>
      ))}
    </ul>
  );
};
