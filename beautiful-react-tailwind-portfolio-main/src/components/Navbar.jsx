import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "../lib/utils";
import { ThemeToggle } from "./ThemeToggle";

// ✅ Edit these if you want different sections/links
const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
  // Example external:
  // { name: "Resume", href: "/resume.pdf", external: true },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // ✅ Works even if deployed under a sub-path (GitHub Pages, etc.)
  const avatarSrc = `${import.meta.env.BASE_URL}profile.jpeg`;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-40 transition-all duration-300",
        isScrolled ? "py-2 bg-background/80 backdrop-blur-md shadow-xs" : "py-3"
      )}
    >
      <div className="container flex items-center justify-between">
        {/* Brand (Top-left) with Avatar */}
        <a
          className="text-lg font-bold text-primary flex items-center gap-2.5"
          href="#hero"
          onClick={() => setIsMenuOpen(false)}
        >
          <img
            src={avatarSrc}
            alt="" /* decorative: the name is right next to it */
            className="h-9 w-9 rounded-full object-cover ring-2 ring-primary/30"
            width="36"
            height="36"
            onError={(e) => {
              // Hide if missing image so navbar doesn't look broken
              e.currentTarget.style.display = "none";
            }}
          />

          <span className="relative z-10">
            <span className="text-glow text-foreground">Dhyan</span>{" "}
            <span className="text-foreground/80">Aaran</span>
          </span>
        </a>

        {/* Right side: desktop nav + mobile button */}
        <div className="flex items-center gap-2 md:gap-6">
          {/* Desktop nav */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                className="text-foreground/80 hover:text-primary transition-colors duration-300"
              >
                {item.name}
              </a>
            ))}
          </div>

          <ThemeToggle />

          {/* Mobile nav button */}
          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden p-2 text-foreground z-50"
            aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile full-screen menu */}
        <div
          className={cn(
            "fixed inset-0 bg-background/95 backdrop-blur-md z-40 flex flex-col items-center justify-center",
            "transition-all duration-300 md:hidden",
            isMenuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          )}
        >
          <div className="flex flex-col space-y-8 text-xl">
            {navItems.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                className="text-foreground/80 hover:text-primary transition-colors duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
