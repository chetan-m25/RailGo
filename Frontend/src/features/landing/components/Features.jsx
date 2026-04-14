import { useEffect, useState } from "react";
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
      "Choose your route and confirm tickets with a fast, distraction-free flow.",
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
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 120);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="about"
      className="border-t border-slate-200 bg-slate-50 px-4 py-24 transition-colors duration-300 sm:px-6 lg:px-8 dark:border-slate-800 dark:bg-slate-900/40"
    >
      <div
        className={`mx-auto max-w-7xl transform transition-all duration-700 ease-out ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Built for modern rail booking
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
            Every flow is designed to reduce friction, from discovery to final
            booking confirmation.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featureItems.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_10px_24px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-[0_18px_30px_rgba(15,23,42,0.09)] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700 dark:shadow-[0_10px_24px_rgba(0,0,0,0.2)] dark:hover:shadow-[0_18px_30px_rgba(0,0,0,0.3)]"
              >
                <div className="inline-flex rounded-lg bg-green-100 p-2 text-green-800 transition-transform duration-300 group-hover:scale-105 dark:bg-green-900/40 dark:text-green-300">
                  <Icon size={18} />
                </div>
                <h3 className="mt-5 text-base font-semibold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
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
