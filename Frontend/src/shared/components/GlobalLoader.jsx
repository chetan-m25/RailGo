import { TrainFront } from "lucide-react";

/**
 * Full-screen branded loader: shown during auth session initialization.
 * Keeps the UI completely free from blank-flash.
 */
const GlobalLoader = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-white dark:bg-slate-950">
      {/* Brand mark */}
      <div className="flex items-center gap-2 opacity-80">
        <TrainFront size={30} className="text-green-600 dark:text-green-500" />
        <span className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
          RailGo
        </span>
      </div>

      {/* Spinner */}
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-green-600 dark:border-slate-700 dark:border-t-green-500" />
    </div>
  );
};

export default GlobalLoader;
