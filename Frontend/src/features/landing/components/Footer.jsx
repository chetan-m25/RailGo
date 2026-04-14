import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const productLinks = [
  { label: "Train Booking", href: "#" },
  { label: "Live Status", href: "#" },
  { label: "PNR Status", href: "#" },
];

const companyLinks = [
  { label: "About RailGo", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Contact", href: "#" },
];

const supportLinks = [
  { label: "Help Center", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Privacy", href: "#" },
];

const socialLinks = [
  { label: "Twitter", icon: FaTwitter, href: "#" },
  { label: "LinkedIn", icon: FaLinkedin, href: "#" },
  { label: "GitHub", icon: FaGithub, href: "#" },
];

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 px-4 pt-16 transition-colors duration-300 sm:px-6 lg:px-8 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-lg font-semibold tracking-tight text-gray-900 dark:text-white">
              RailGo
            </p>
            <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600 dark:text-slate-300">
              RailGo helps you book train tickets quickly and reliably.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    className="rounded-lg border border-slate-200 bg-white p-2.5 text-slate-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-green-700 hover:text-green-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-green-500 dark:hover:text-green-400"
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5">
              {productLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-slate-600 transition-colors duration-300 hover:text-green-700 dark:text-slate-300 dark:hover:text-green-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-slate-600 transition-colors duration-300 hover:text-green-700 dark:text-slate-300 dark:hover:text-green-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
              Support
            </h3>
            <ul className="mt-4 space-y-2.5">
              {supportLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-slate-600 transition-colors duration-300 hover:text-green-700 dark:text-slate-300 dark:hover:text-green-400"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 py-6 dark:border-slate-800">
          <p className="text-center text-xs text-slate-500 dark:text-slate-400">
            &copy; 2026 RailGo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
