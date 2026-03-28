import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { SITE_NAME } from "../constants/brand";
import { useLanguage } from "../context/LanguageContext";
import { Car, LogOut, Menu, X, Languages } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const { user, logout } = useApp();
  const { t, toggleLanguage, language } = useLanguage();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/", label: t("nav.home") },
    { to: "/cars", label: t("nav.cars") },
  ];

  if (user) {
    links.push({ to: "/bookings", label: t("nav.bookings") });
    links.push({ to: "/favorites", label: t("nav.favorites") });
    if (user.role === "admin") links.push({ to: "/dashboard", label: t("nav.dashboard") });
  }

  const isActive = (path) => location.pathname === path;
  const langLabel = language === "fr" ? t("nav.switchToAr") : t("nav.switchToFr");

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-4 sm:pt-4">
      <nav className="pointer-events-auto relative w-full max-w-6xl overflow-hidden rounded-[1.35rem] liquid-glass-nav-premium">
        <div
          className="pointer-events-none absolute -start-24 -top-24 h-48 w-48 rounded-full bg-primary/15 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -end-16 top-0 h-40 w-40 rounded-full bg-[hsl(230,85%,58%)]/12 blur-3xl"
          aria-hidden
        />

        <div className="relative flex items-center justify-between gap-3 px-3 py-2.5 sm:px-5 sm:py-3">
          <Link
            to="/"
            className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
            onClick={() => setOpen(false)}
          >
            <div className="relative shrink-0">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary to-accent opacity-40 blur-lg transition-opacity group-hover:opacity-70" />
              <div className="relative rounded-2xl bg-gradient-to-br from-primary to-accent p-2 shadow-lg shadow-primary/30 ring-2 ring-white/50 transition-transform group-hover:scale-[1.03]">
                <Car className="h-5 w-5 text-primary-foreground sm:h-[22px] sm:w-[22px]" />
              </div>
            </div>
            <span className="truncate font-display text-lg font-bold tracking-tight text-foreground sm:text-xl">
              {SITE_NAME}
            </span>
          </Link>

          <div className="hidden items-center md:flex">
            <div className="flex items-center gap-0.5 rounded-2xl border border-white/40 bg-white/35 p-1 shadow-inner backdrop-blur-md">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition-all ${
                    isActive(l.to)
                      ? "bg-white/95 text-primary shadow-md shadow-primary/10 ring-1 ring-primary/15"
                      : "text-muted-foreground hover:bg-white/55 hover:text-foreground"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={toggleLanguage}
              className="flex items-center gap-2 rounded-xl border border-white/55 bg-white/45 px-3 py-2 text-xs font-bold tracking-wide text-foreground shadow-sm backdrop-blur-md transition hover:bg-white/75"
              title={langLabel}
            >
              <Languages className="h-4 w-4 text-primary" />
              <span className="tabular-nums">{language === "fr" ? "FR" : "عربي"}</span>
            </button>

            {user ? (
              <>
                <div className="flex items-center gap-2 rounded-2xl border border-primary/15 bg-gradient-to-r from-primary/[0.1] to-accent/[0.08] px-3 py-1.5 shadow-sm">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-xs font-bold text-primary-foreground shadow-md ring-2 ring-white/60">
                    {user.name[0]}
                  </div>
                  <span className="max-w-[120px] truncate text-sm font-medium text-foreground">{user.name}</span>
                </div>
                <button
                  type="button"
                  onClick={logout}
                  className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-red-500/[0.12] hover:text-destructive"
                >
                  <LogOut className="h-4 w-4" /> {t("nav.logout")}
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-xl px-3.5 py-2 text-sm font-semibold text-muted-foreground transition hover:bg-white/50 hover:text-foreground"
                >
                  {t("nav.login")}
                </Link>
                <Link
                  to="/register"
                  className="rounded-xl bg-gradient-to-r from-primary to-accent px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition hover:brightness-[1.03]"
                >
                  {t("nav.register")}
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded-xl border border-white/30 bg-white/30 p-2 text-foreground backdrop-blur-sm transition hover:bg-white/50 md:hidden"
            aria-expanded={open}
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="relative overflow-hidden border-t border-white/35 md:hidden"
            >
              <div className="flex flex-col gap-1 bg-white/20 px-3 pb-4 pt-2 backdrop-blur-md">
                {links.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                      isActive(l.to)
                        ? "bg-white/80 text-primary shadow-sm"
                        : "text-muted-foreground hover:bg-white/50 hover:text-foreground"
                    }`}
                  >
                    {l.label}
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    toggleLanguage();
                  }}
                  className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition hover:bg-white/50 hover:text-foreground"
                >
                  <Languages className="h-4 w-4 text-primary" />
                  {langLabel}
                </button>
                <div className="mt-2 border-t border-white/40 pt-2">
                  {user ? (
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setOpen(false);
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-muted-foreground hover:bg-white/50 hover:text-foreground"
                    >
                      <LogOut className="h-4 w-4" /> {t("nav.logout")}
                    </button>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        onClick={() => setOpen(false)}
                        className="block rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-white/50"
                      >
                        {t("nav.login")}
                      </Link>
                      <Link
                        to="/register"
                        onClick={() => setOpen(false)}
                        className="mt-1 block rounded-xl bg-gradient-to-r from-primary to-accent px-3 py-2.5 text-center text-sm font-semibold text-primary-foreground shadow-md"
                      >
                        {t("nav.register")}
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
