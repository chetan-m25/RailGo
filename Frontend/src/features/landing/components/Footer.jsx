import { TrainFront } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const productLinks = [
  { label: "Train Booking" /*href: "#"*/ },
  { label: "Live Status" /*href: "#"*/ },
  { label: "PNR Status" /*href: "#"*/ },
];

const companyLinks = [
  { label: "About RailGo" /*href: "#"*/ },
  { label: "Careers" /*href: "#"*/ },
  { label: "Contact" /*href: "#"*/ },
];

const supportLinks = [
  { label: "Help Center" /*href: "#"*/ },
  { label: "Terms" /*href: "#"*/ },
  { label: "Privacy" /*href: "#"*/ },
];

const socialLinks = [
  { label: "Twitter", icon: FaTwitter, href: "" },
  {
    label: "LinkedIn",
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/chetan-m25/",
  },
  { label: "GitHub", icon: FaGithub, href: "https://github.com/chetan-m25/" },
];

const linkColGroups = [
  { heading: "Product", links: productLinks },
  { heading: "Company", links: companyLinks },
  { heading: "Support", links: supportLinks },
];

const Footer = () => {
  return (
    <footer className="border-t border-slate-100 bg-slate-50/80 px-4 pt-16 transition-colors duration-300 sm:px-6 lg:px-8 dark:border-slate-800/60 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <TrainFront
                size={18}
                className="text-green-600 dark:text-green-500"
              />
              <p className="text-base font-semibold tracking-tight text-slate-900 dark:text-white">
                RailGo
              </p>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-6 text-slate-500 dark:text-slate-400">
              Book train tickets quickly and reliably. Built for everyday
              commuters and long-distance travelers alike.
            </p>
            {/* Social icons */}
            <div className="mt-6 flex items-center gap-2">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 transition-all duration-200 hover:-translate-y-0.5 hover:border-green-600/40 hover:text-green-700 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-green-500/40 dark:hover:text-green-400"
                  >
                    <Icon size={14} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link columns */}
          {linkColGroups.map((group) => (
            <div key={group.heading}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                {group.heading}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-slate-500 transition-colors duration-200 hover:text-green-700 dark:text-slate-400 dark:hover:text-green-400"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-slate-100 py-6 sm:flex-row dark:border-slate-800/60">
          <p className="text-xs text-slate-400 dark:text-slate-500">
            © 2026 RailGo. All rights reserved.
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500">
            Made for smarter journeys.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
