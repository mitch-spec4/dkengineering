import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";

// Switches between the dark (default) and light theme and remembers the choice.
// index.html applies the saved choice before the page draws, so there is no flash.
const ThemeToggle = ({ className = "" }: { className?: string }) => {
  const [dark, setDark] = useState(() => !document.documentElement.classList.contains("light"));

  const toggle = () => {
    const nextDark = !dark;
    document.documentElement.classList.toggle("light", !nextDark);
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {
      /* storage unavailable: the choice just won't be remembered */
    }
    setDark(nextDark);
  };

  return (
    <motion.button
      whileTap={{ scale: 0.85 }}
      onClick={toggle}
      className={`relative p-2 rounded-full border border-border bg-secondary/50 hover:bg-secondary transition-colors ${className}`}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Light mode" : "Dark mode"}
    >
      <motion.div initial={false} animate={{ rotate: dark ? 0 : 180 }} transition={{ duration: 0.3 }}>
        {dark ? <Moon size={16} className="text-foreground" /> : <Sun size={16} className="text-foreground" />}
      </motion.div>
    </motion.button>
  );
};

export default ThemeToggle;
