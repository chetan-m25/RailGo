import { useEffect, useMemo, useState } from "react";
import Features from "../components/Features";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import WhyChoose from "../components/WhyChoose";

const THEME_STORAGE_KEY = "railgo-theme";
const USER_STORAGE_KEY = "railgo-user";

const getInitialTheme = () => {
  if (typeof window === "undefined") {
    return false;
  }

  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme) {
    return savedTheme === "dark";
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

const Home = () => {
  const [isDarkMode, setIsDarkMode] = useState(getInitialTheme);

  const isAuthenticated = useMemo(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return Boolean(window.localStorage.getItem(USER_STORAGE_KEY));
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    window.localStorage.setItem(
      THEME_STORAGE_KEY,
      isDarkMode ? "dark" : "light",
    );
  }, [isDarkMode]);

  const handleToggleTheme = () => setIsDarkMode((prev) => !prev);

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white">
      <Navbar isDarkMode={isDarkMode} onToggleTheme={handleToggleTheme} />
      <main className="isolate">
        <Hero isAuthenticated={isAuthenticated} />
        <Features />
        <WhyChoose />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
