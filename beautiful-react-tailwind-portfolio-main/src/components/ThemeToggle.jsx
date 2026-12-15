import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export const ThemeToggle = ({ className }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    const storedPreference = localStorage.getItem("themePreferenceSet");

    // ✅ Default to light if nothing is stored
    if (storedTheme === "dark" && storedPreference === "true") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const next = !isDarkMode;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    localStorage.setItem("themePreferenceSet", "true");
    setIsDarkMode(next);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "p-2 rounded-full transition-colors duration-300 hover:bg-primary/10",
        className
      )}
    >
      {isDarkMode ? (
        <Sun className="h-5 w-5 text-yellow-300" aria-hidden="true" />
      ) : (
        <Moon className="h-5 w-5 text-blue-900" aria-hidden="true" />
      )}
    </button>
  );
};
