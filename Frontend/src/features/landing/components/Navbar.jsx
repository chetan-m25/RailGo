import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LogOut, Moon, Sun, TrainFront } from "lucide-react";
import { ROUTES } from "../../../constants/routes";

const Navbar = ({ isDarkMode, onToggleTheme, isAuthenticated, onLogout }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? "border-slate-200/80 bg-white/90 shadow-[0_1px_12px_rgba(15,23,42,0.06)] backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/90"
          : "border-transparent bg-white/60 backdrop-blur-md dark:border-transparent dark:bg-slate-950/60"
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to={ROUTES.HOME}
          className="flex items-center gap-2 text-slate-900 transition-opacity duration-200 hover:opacity-70 dark:text-white"
        >
          <TrainFront
            size={24}
            className="text-green-600 dark:text-green-500"
          />
          <span className="text-base font-semibold tracking-tight">RailGo</span>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {isAuthenticated ? (
            <>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 transition-all duration-200 hover:bg-slate-50 hover:text-red-400 hover:border-red-400 dark:border-slate-700 dark:text-slate-400 dark:hover:border-red-400 dark:hover:bg-slate-900 dark:hover:text-red-400"
              >
                <LogOut size={14} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to={ROUTES.LOGIN}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white sm:px-4"
              >
                Login
              </Link>
              <Link
                to={ROUTES.REGISTER}
                className="rounded-xl bg-green-700 px-3.5 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-green-800 hover:shadow-[0_4px_14px_rgba(21,128,61,0.32)] sm:px-4"
              >
                Sign up
              </Link>
            </>
          )}

          <button
            type="button"
            aria-label="Toggle dark mode"
            onClick={onToggleTheme}
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {isDarkMode ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
