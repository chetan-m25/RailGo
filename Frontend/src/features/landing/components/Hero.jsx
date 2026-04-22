import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const STATS = [
  { value: "50K+", label: "Trips booked" },
  { value: "4.9★", label: "Avg. rating" },
  { value: "200+", label: "Routes" },
];

const Hero = ({ isAuthenticated }) => {
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  const handleBookNow = () => {
    navigate(isAuthenticated ? "/trains" : "/login");
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden px-4 pb-24 pt-20 sm:px-6 lg:px-8 lg:pb-32 lg:pt-28"
    >
      {/* Backgrounds */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[480px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-5%,rgba(22,101,52,0.125),transparent)] dark:bg-[radial-gradient(ellipse_60%_50%_at_50%_-5%,rgba(34,197,94,0.09),transparent)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(to_right,rgba(148,163,184,0.088)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.088)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)] dark:[background-image:linear-gradient(to_right,rgba(148,163,184,0.066)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.066)_1px,transparent_1px)]" />
      <div className="pointer-events-none absolute -left-32 top-28 -z-10 h-64 w-64 rounded-full bg-slate-200/50 blur-3xl dark:bg-slate-800/20" />

      <div className="mx-auto max-w-6xl">
        <div
          className={`grid items-center gap-12 transition-[opacity,transform] duration-500 ease-out lg:grid-cols-[1.15fr_0.85fr] ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          {/* Left */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-green-800 dark:border-green-900/50 dark:bg-green-900/20 dark:text-green-300">
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-600" />
              </span>
              Reliable Train Journeys
            </span>

            {/* Headline */}
            <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.07] lg:mx-0 lg:text-[3.75rem] lg:leading-[1.05] dark:text-white">
              Book smarter rail trips with{" "}
              <span className="text-green-700 dark:text-green-400">RailGo</span>
            </h1>

            {/* Sub-copy */}
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-500 sm:text-lg lg:mx-0 dark:text-slate-400">
              Plan journeys with accurate schedules, fast booking, and
              dependable confirmations built for everyday travelers.
            </p>

            {/* CTA */}
            <div className="mt-10 flex justify-center lg:justify-start">
              <button
                onClick={handleBookNow}
                className="group inline-flex items-center gap-2.5 rounded-2xl bg-green-700 px-8 py-3.5 text-base font-semibold text-white shadow-[0_6px_20px_rgba(21,128,61,0.26)] transition-all duration-300 hover:scale-[1.03] hover:bg-green-800 hover:shadow-[0_10px_28px_rgba(21,128,61,0.36)] active:scale-[0.98]"
              >
                Reserve Now
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </div>

            {/* Stats */}
            <div className="mt-10 flex items-center justify-center gap-0 lg:justify-start">
              {STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`px-5 text-center first:pl-0 lg:text-left ${
                    i > 0
                      ? "border-l border-slate-200 dark:border-slate-700/60"
                      : ""
                  }`}
                >
                  <p className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right (Animated Journey Card) */}
          <div
            className={`transition-[opacity,transform] duration-500 ease-out delay-100 ${
              mounted ? "translate-x-0 opacity-100" : "translate-x-5 opacity-0"
            }`}
          >
            <div className="relative w-full rounded-3xl border border-slate-200/80 bg-slate-50/60 p-6 shadow-[0_20px_50px_rgba(15,23,42,0.07)] backdrop-blur-sm dark:border-slate-700/60 dark:bg-slate-900/70 dark:shadow-[0_20px_50px_rgba(0,0,0,0.22)]">
              {/* Card header */}
              <div className="mb-5 flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
                    Next departure
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                    Hubli → Bangalore
                  </p>
                </div>
                <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800 dark:bg-green-900/40 dark:text-green-300">
                  On time
                </span>
              </div>

              {/* SVG route */}
              <svg viewBox="0 0 400 168" className="w-full h-auto" fill="none">
                {/* Track */}
                <path
                  d="M24 140 C 112 24, 200 24, 288 140 S 376 140, 376 140"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="5 7"
                  className="text-slate-300 dark:text-slate-700"
                />
                {/* Station dots */}
                <circle cx="24" cy="140" r="4.5" className="fill-green-600" />
                <circle
                  cx="200"
                  cy="36"
                  r="4"
                  className="fill-slate-300 dark:fill-slate-600"
                />
                <circle cx="376" cy="140" r="4.5" className="fill-green-600" />
                {/* Station labels */}
                <text
                  x="24"
                  y="158"
                  textAnchor="middle"
                  fontSize="9.5"
                  className="fill-slate-500 dark:fill-slate-400"
                >
                  Hubli
                </text>
                <text
                  x="200"
                  y="24"
                  textAnchor="middle"
                  fontSize="9.5"
                  className="fill-slate-400 dark:fill-slate-500"
                >
                  Davanagere
                </text>
                <text
                  x="376"
                  y="158"
                  textAnchor="middle"
                  fontSize="9.5"
                  className="fill-slate-500 dark:fill-slate-400"
                >
                  Bangalore
                </text>
                {/* Glow ring */}
                <circle r="11" fill="rgba(34,197,94,0.18)">
                  <animateMotion
                    dur="6s"
                    repeatCount="indefinite"
                    path="M24 140 C 112 24, 200 24, 288 140 S 376 140, 376 140"
                  />
                </circle>
                {/* Train dot */}
                <circle r="6" className="fill-green-600">
                  <animateMotion
                    dur="6s"
                    repeatCount="indefinite"
                    path="M24 140 C 112 24, 200 24, 288 140 S 376 140, 376 140"
                  />
                </circle>
              </svg>

              {/* Card footer */}
              <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-4 dark:border-slate-700/60">
                <div>
                  <p className="text-xs text-slate-400 dark:text-slate-500">
                    Departs
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    10:30 PM
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-400 dark:text-slate-500">
                    Duration
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    7h 50m
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400 dark:text-slate-500">
                    Arrives
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    06:20 AM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
