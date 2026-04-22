import { Link, Navigate } from "react-router-dom";
import { ArrowLeft, TrainFront } from "lucide-react";
import AuthForm from "../components/AuthForm";
import useAuth from "../hooks/useAuth";
import { ROUTES } from "../../../constants/routes";
import GlobalLoader from "../../../shared/components/GlobalLoader";

const Register = () => {
  const { isAuthenticated, isInitializing } = useAuth();

  if (isInitializing) {
    return <GlobalLoader />;
  }

  if (isAuthenticated) {
    return <Navigate to={ROUTES.TRAINS} replace />;
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      {/* Top bar */}
      <header className="flex shrink-0 items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
        <Link
          to={ROUTES.HOME}
          className="flex items-center gap-2 text-slate-900 transition-all duration-200 hover:opacity-70 dark:text-white"
        >
          <TrainFront
            size={20}
            className="text-green-600 dark:text-green-500"
          />
          <span className="text-base font-semibold tracking-tight">RailGo</span>
        </Link>

        <Link
          to={ROUTES.HOME}
          className="inline-flex items-center gap-1.5 text-sm text-slate-500 transition-all duration-200 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <ArrowLeft size={14} />
          Back to home
        </Link>
      </header>

      <main className="flex flex-1 items-start justify-center px-4 pt-10 pb-10 md:items-center md:pt-0">
        <AuthForm mode="register" />
      </main>
    </div>
  );
};

export default Register;
