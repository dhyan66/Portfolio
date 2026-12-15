import { useEffect, useRef, useState } from "react";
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
  const menuButtonRef = useRef(null);

  // ✅ Works even if deployed under a sub-path (GitHub Pages, etc.)
  const avatarSrc = `${import.meta.env.BASE_URL}profile.jpeg`;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Escape closes the mobile menu and returns focus to the toggle button.
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  return (
    <nav
      aria-label="Main"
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
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="relative md:hidden p-2 text-foreground z-50"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? (
              <X size={24} aria-hidden="true" />
            ) : (
              <Menu size={24} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile full-screen menu */}
        {/* `invisible` when closed removes the links from the tab order
            (opacity alone left 5 invisible, focusable links). */}
        <div
          id="mobile-menu"
          className={cn(
            "fixed inset-0 bg-background/95 backdrop-blur-md z-40 flex flex-col items-center justify-center",
            "transition-[opacity,visibility] duration-300 md:hidden",
            isMenuOpen
              ? "visible opacity-100 pointer-events-auto"
              : "invisible opacity-0 pointer-events-none"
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
