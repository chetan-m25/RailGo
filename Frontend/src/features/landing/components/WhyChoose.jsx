import { useEffect, useState } from "react";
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
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 180);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="border-t border-slate-200 bg-white px-4 py-24 transition-colors duration-300 sm:px-6 lg:px-8 dark:border-slate-800 dark:bg-slate-950">
      <div
        className={`mx-auto max-w-7xl transform transition-all duration-700 ease-out ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Why RailGo?
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
            Designed to keep booking effortless while giving you the confidence
            of reliable updates and secure transactions.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-[0_14px_24px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-slate-700 dark:hover:shadow-[0_14px_24px_rgba(0,0,0,0.3)]"
              >
                <div className="inline-flex rounded-lg bg-green-100 p-2 text-green-800 transition-transform duration-300 group-hover:scale-105 dark:bg-green-900/40 dark:text-green-300">
                  <Icon size={18} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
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
