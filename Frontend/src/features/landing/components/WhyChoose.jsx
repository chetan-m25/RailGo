import { useEffect, useRef, useState } from "react";
import { Bolt, ShieldCheck, Waves } from "lucide-react";

const highlights = [
  {
    title: "Fast booking",
    description:
      "Reserve your preferred train quickly with a simplified booking flow.",
    icon: Bolt,
  },
  {
    title: "Real-time updates",
    description:
      "Stay informed with timely train status and schedule changes when they matter.",
    icon: Waves,
  },
  {
    title: "Secure & reliable",
    description:
      "Travel confidently with secure checkout and trusted booking confirmations.",
    icon: ShieldCheck,
  },
];

const WhyChoose = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-t border-slate-100 bg-white px-4 py-24 transition-colors duration-300 sm:px-6 lg:px-8 dark:border-slate-800/60 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div
          className={`max-w-2xl transition-all duration-700 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Why RailGo?
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-base dark:text-slate-400">
            Designed to keep booking effortless while giving you the confidence
            of reliable updates and secure transactions.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                style={{
                  transitionDelay: isVisible ? `${index * 80}ms` : "0ms",
                }}
                className={`group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/80 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-slate-300 hover:bg-white hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] dark:border-slate-800/80 dark:bg-slate-900/60 dark:hover:border-slate-700 dark:hover:bg-slate-900 dark:hover:shadow-[0_12px_28px_rgba(0,0,0,0.28)] ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-5 opacity-0"
                }`}
              >
                {/* Subtle top accent line */}
                <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-green-500/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="inline-flex rounded-xl bg-green-50 p-2.5 text-green-700 transition-transform duration-300 group-hover:scale-105 dark:bg-green-900/30 dark:text-green-400">
                  <Icon size={17} />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
