import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Hero = ({ isAuthenticated }) => {
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(timer);
  }, []);

  const handleBookNow = () => {
    navigate(isAuthenticated ? "/trains" : "/login");
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden px-4 pb-24 pt-20 sm:px-6 lg:px-8 lg:pb-32 lg:pt-24"
    >
      {/* background */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(ellipse_at_top,rgba(22,101,52,0.12),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.10),transparent_65%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-size-[26px_26px] mask-[radial-gradient(ellipse_75%_60%_at_50%_5%,black,transparent_90%)] dark:bg-[linear-gradient(to_right,rgba(148,163,184,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.045)_1px,transparent_1px)]" />
      <div className="pointer-events-none absolute -left-24 top-28 -z-10 h-56 w-56 rounded-full bg-slate-200/45 blur-3xl dark:bg-slate-700/20" />

      <div
        className={`mx-auto grid max-w-6xl items-center gap-10 transform transition-all duration-700 ease-out lg:grid-cols-[1.1fr_0.9fr] ${
          mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        {/* LEFT SIDE */}
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-green-800 dark:border-green-900/50 dark:bg-green-900/20 dark:text-green-300">
            Reliable Train Journeys
          </p>

          <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-6xl sm:leading-[1.02] lg:mx-0 lg:text-[4.25rem] lg:leading-[0.98] dark:text-white">
            Book smarter rail trips with RailGo
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg lg:mx-0 dark:text-slate-300">
            Plan your journey faster with accurate schedules, quick booking, and
            dependable confirmations built for daily and long-distance
            travelers.
          </p>

          <button
            onClick={handleBookNow}
            className="group mt-10 inline-flex items-center gap-2 rounded-2xl bg-green-700 px-9 py-4 text-base font-semibold text-white shadow-[0_10px_24px_rgba(21,128,61,0.30)] transition-all duration-300 hover:scale-[1.05] hover:bg-green-800 active:scale-[0.99]"
          >
            Book Now
            <ArrowRight className="group-hover:translate-x-1 transition" />
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative hidden w-full lg:block">
          <div className="relative w-full rounded-3xl border border-slate-200/70 bg-slate-50/50 p-6 backdrop-blur-sm dark:border-slate-700/70 dark:bg-slate-900/70">
            {/* SVG TRAIN PATH */}
            <svg viewBox="0 0 400 200" className="w-full h-44" fill="none">
              {/* track */}
              <path
                d="M10 140 C 100 20, 200 20, 300 140 S 390 140, 390 140"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="6 8"
                className="text-slate-300 dark:text-slate-700"
              />

              {/* station dots */}
              <circle cx="10" cy="140" r="4" className="fill-green-600" />
              <circle cx="200" cy="40" r="4" className="fill-green-600" />
              <circle cx="390" cy="140" r="4" className="fill-green-600" />

              {/* moving dot */}
              <circle r="6" className="fill-green-600 shadow-lg">
                <animateMotion
                  dur="8s"
                  repeatCount="indefinite"
                  path="M10 140 C 100 20, 200 20, 300 140 S 390 140, 390 140"
                />
              </circle>
            </svg>
          </div>
        </div>

        {/* MOBILE ANIMATION */}
        <div className="mt-10 block w-full lg:hidden">
          <div className="relative w-full rounded-3xl border border-slate-200/70 bg-slate-50/50 p-5 backdrop-blur-sm dark:border-slate-700/70 dark:bg-slate-900/70">
            <svg viewBox="0 0 400 200" className="w-full h-40" fill="none">
              <path
                d="M10 140 C 100 20, 200 20, 300 140 S 390 140, 390 140"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="6 8"
                className="text-slate-300 dark:text-slate-700"
              />

              <circle cx="10" cy="140" r="4" className="fill-green-600" />
              <circle cx="200" cy="40" r="4" className="fill-green-600" />
              <circle cx="390" cy="140" r="4" className="fill-green-600" />

              <circle r="6" className="fill-green-600 shadow-lg">
                <animateMotion
                  dur="8s"
                  repeatCount="indefinite"
                  path="M10 140 C 100 20, 200 20, 300 140 S 390 140, 390 140"
                />
              </circle>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
