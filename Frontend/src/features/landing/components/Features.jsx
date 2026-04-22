import { useEffect, useRef, useState } from "react";
import {
  BadgeCheck,
  CreditCard,
  ShieldCheck,
  SearchCheck,
  TrainFront,
} from "lucide-react";

const featureItems = [
  {
    title: "Easy booking",
    description:
      "Choose your route and confirm tickets with a fast, distraction free flow.",
    icon: BadgeCheck,
  },
  {
    title: "Live train status",
    description:
      "Track departure and arrival updates instantly so your plans stay accurate.",
    icon: TrainFront,
  },
  {
    title: "Secure payments",
    description:
      "Complete transactions safely with secure payment handling and instant confirmations.",
    icon: CreditCard,
  },
  {
    title: "Fast search",
    description:
      "Locate the best train in seconds with optimized route and schedule matching.",
    icon: SearchCheck,
  },
  {
    title: "Trusted experience",
    description:
      "Rely on a booking platform designed for consistency, speed, and confidence.",
    icon: ShieldCheck,
  },
];

const Features = () => {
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
      id="about"
      ref={sectionRef}
      className="border-t border-slate-100 bg-slate-50/80 px-4 py-24 transition-colors duration-300 sm:px-6 lg:px-8 dark:border-slate-800/60 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div
          className={`max-w-2xl transition-all duration-700 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Built for modern rail booking
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-base dark:text-slate-400">
            Every flow is designed to reduce friction, from discovery to final
            booking confirmation.
          </p>
        </div>

        {/* Cards grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featureItems.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                style={{
                  transitionDelay: isVisible ? `${index * 70}ms` : "0ms",
                }}
                className={`group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.04)] transition-all duration-400 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_12px_28px_rgba(15,23,42,0.09)] dark:border-slate-800/80 dark:bg-slate-900 dark:shadow-none dark:hover:border-slate-700 dark:hover:shadow-[0_12px_28px_rgba(0,0,0,0.28)] ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-5 opacity-0"
                }`}
              >
                {/* Index */}
                <p className="mb-4 font-mono text-xs text-slate-300 dark:text-slate-700">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div className="inline-flex rounded-xl bg-green-50 p-2.5 text-green-700 transition-transform duration-300 group-hover:scale-105 dark:bg-green-900/30 dark:text-green-400">
                  <Icon size={17} />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
