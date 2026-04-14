import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Moon, Sun } from "lucide-react";

const Navbar = ({ isDarkMode, onToggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-all duration-300 ${
        isScrolled
          ? "border-slate-200 bg-slate-50 shadow-sm dark:border-slate-800 dark:bg-slate-950/75"
          : "border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/75"
      }`}
    >
      <nav className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="/home"
          className="text-xl font-semibold tracking-tight text-slate-900 transition-colors dark:text-white"
        >
          RailGo
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/login"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors duration-300 hover:bg-slate-200 dark:text-slate-200 dark:hover:bg-slate-800 sm:px-4"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="rounded-xl bg-green-700 px-3.5 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-[1.02] hover:bg-green-800 hover:shadow-sm sm:px-4"
          >
            Signup
          </Link>
          <button
            type="button"
            aria-label="Toggle dark mode"
            onClick={onToggleTheme}
            className="rounded-lg border border-slate-200 p-2 text-slate-700 transition-colors duration-300 hover:bg-slate-200 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
