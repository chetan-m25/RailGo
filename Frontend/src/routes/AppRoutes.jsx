import { AnimatePresence } from "framer-motion";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { LogOut, TrainFront, ShieldAlert } from "lucide-react";
import Home from "../features/landing/pages/Home";
import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";
import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";
import useAuth from "../features/auth/hooks/useAuth";
import { ROUTES } from "../constants/routes";
import PageTransition from "../shared/components/PageTransition";

// Placeholder pages

const TrainsPage = () => {
  const { user, logout } = useAuth();

  return (
    <PageTransition>
      <main className="flex min-h-screen w-full items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
        <div className="flex w-full max-w-md flex-col items-center rounded-3xl border border-slate-200/80 bg-white p-10 text-center shadow-[0_4px_24px_rgba(15,23,42,0.06)] dark:border-slate-800/80 dark:bg-slate-900/80 dark:shadow-[0_4px_24px_rgba(0,0,0,0.25)]">
          <div className="mb-5 inline-flex rounded-full bg-green-50 p-4 text-green-600 dark:bg-green-900/30 dark:text-green-500">
            <TrainFront size={32} />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Trains Dashboard
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            Welcome back,{" "}
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {user?.name}
            </span>
            . The booking system is currently under construction.
          </p>
          <button
            type="button"
            onClick={logout}
            className="mt-8 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-slate-100 px-6 text-sm font-semibold text-slate-700 transition-all duration-200 hover:bg-red-500 hover:text-white active:bg-red-500 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-red-700 dark:active:bg-red-700"
          >
            <LogOut size={16} />
            Logout securely
          </button>
        </div>
      </main>
    </PageTransition>
  );
};

const AdminPage = () => (
  <PageTransition>
    <main className="flex min-h-screen w-full items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
      <div className="flex w-full max-w-md flex-col items-center rounded-3xl border border-slate-200/80 bg-white p-10 text-center shadow-[0_4px_24px_rgba(15,23,42,0.06)] dark:border-slate-800/80 dark:bg-slate-900/80 dark:shadow-[0_4px_24px_rgba(0,0,0,0.25)]">
        <div className="mb-5 inline-flex rounded-full bg-slate-100 p-4 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
          <ShieldAlert size={32} />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Admin Dashboard
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          You are authenticated as an administrator. Metrics and reports will
          appear here.
        </p>
      </div>
    </main>
  </PageTransition>
);

// Router

const AppRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route
          path={ROUTES.HOME}
          element={
            <PageTransition>
              <Home />
            </PageTransition>
          }
        />
        <Route
          path={ROUTES.LOGIN}
          element={
            <PageTransition>
              <Login />
            </PageTransition>
          }
        />
        <Route
          path={ROUTES.REGISTER}
          element={
            <PageTransition>
              <Register />
            </PageTransition>
          }
        />

        <Route element={<ProtectedRoute />}>
          <Route path={ROUTES.TRAINS} element={<TrainsPage />} />
        </Route>

        <Route element={<AdminRoute />}>
          <Route path={ROUTES.ADMIN} element={<AdminPage />} />
        </Route>

        <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
      </Routes>
    </AnimatePresence>
  );
};

export default AppRoutes;
