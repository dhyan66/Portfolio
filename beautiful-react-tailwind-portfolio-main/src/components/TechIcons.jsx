import { cn } from "@/lib/utils";
import { darkLogoClasses, getTechIcon } from "@/lib/techIcons";

export const TechIcons = ({ technologies, className = "" }) => {
  if (!technologies?.length) {
    return null;
  }

  return (
    <ul
      className={cn("flex flex-wrap items-center gap-2", className)}
      aria-label="Technologies used"
    >
      {technologies.map((tech) => {
        const icon = getTechIcon(tech);

        if (!icon) {
          return (
            <li
              key={tech}
              className="px-2 py-1 text-[10px] font-medium border rounded-full bg-secondary/60"
            >
              {tech}
            </li>
          );
        }

        return (
          <li key={tech} className="inline-flex items-center" title={tech}>
            {/* No visible label here, so the logo's alt text carries the name */}
            <img
              src={icon.src}
              alt={tech}
              className={cn(
                "h-4 w-4 md:h-[18px] md:w-[18px]",
                icon.dark && darkLogoClasses
              )}
              loading="lazy"
              width="18"
              height="18"
            />
          </li>
        );
      })}
    </ul>
  );
};
