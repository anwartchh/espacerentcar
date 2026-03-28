import { Car, Mail, MapPin, Phone, Facebook, Instagram, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { SITE_NAME, SITE_EMAIL } from "../constants/brand";
import { motion } from "framer-motion";

const Footer = () => {
  const { t } = useLanguage();

  const social = [
    { href: "https://facebook.com", label: "Facebook", icon: Facebook },
    { href: "https://instagram.com", label: "Instagram", icon: Instagram },
    { href: "https://wa.me/212524123456", label: "WhatsApp", icon: MessageCircle },
  ];

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-border/40 bg-gradient-to-b from-background via-card/40 to-secondary/30">
      {/* Decorative top glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="pointer-events-none absolute -start-20 top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -end-16 bottom-32 h-64 w-64 rounded-full bg-[hsl(230,85%,60%)]/10 blur-3xl" />

      <div className="liquid-glass-footer relative border-t-0">
        <div className="container relative mx-auto px-4 pb-10 pt-12 lg:pb-12 lg:pt-16">
          {/* Newsletter strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-r from-primary/[0.08] via-white/50 to-accent/[0.06] p-1 shadow-xl shadow-primary/10 backdrop-blur-md"
          >
            <div className="flex flex-col gap-5 rounded-[1.35rem] bg-white/65 px-5 py-6 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-8 sm:py-7">
              <div className="max-w-xl">
                <p className="font-display text-lg font-bold text-foreground sm:text-xl">{t("footer.newsletterTitle")}</p>
                <p className="mt-1 text-sm text-muted-foreground">{t("footer.newsletterHint")}</p>
              </div>
              <form
                className="flex w-full flex-col gap-2 sm:max-w-md sm:flex-row sm:items-center"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder={t("footer.newsletterPlaceholder")}
                  className="h-12 w-full rounded-xl border border-border/80 bg-background/80 px-4 text-sm text-foreground shadow-inner outline-none ring-primary/20 transition placeholder:text-muted-foreground focus:border-primary/40 focus:ring-2"
                  readOnly
                  aria-label={t("footer.newsletterPlaceholder")}
                />
                <button
                  type="submit"
                  className="h-12 shrink-0 rounded-xl bg-gradient-to-r from-primary to-accent px-6 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition hover:brightness-[1.03] sm:w-auto"
                >
                  {t("footer.newsletterCta")}
                </button>
              </form>
            </div>
          </motion.div>

          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Brand column */}
            <div className="lg:col-span-4">
              <Link to="/" className="group mb-6 inline-flex items-center gap-3">
                <div className="gradient-primary rounded-2xl p-2 shadow-lg shadow-primary/25 transition group-hover:scale-[1.03]">
                  <Car className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <span className="font-display text-2xl font-bold tracking-tight text-foreground">{SITE_NAME}</span>
                  <span className="mt-0.5 block text-xs font-medium uppercase tracking-[0.2em] text-primary/80">
                    {t("footer.morocco")}
                  </span>
                </div>
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{t("footer.tagline")}</p>

              <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-foreground/70">{t("footer.followUs")}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {social.map(({ href, label, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/60 bg-card/80 text-muted-foreground shadow-sm transition hover:border-primary/30 hover:bg-primary/10 hover:text-primary"
                    aria-label={label}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </div>

            {/* Links + contact */}
            <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-2">
              <div>
                <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-foreground">
                  {t("footer.quickLinks")}
                </h4>
                <ul className="space-y-3">
                  {[
                    [t("footer.browseCars"), "/cars"],
                    [t("nav.login"), "/login"],
                    [t("nav.register"), "/register"],
                  ].map(([label, path]) => (
                    <li key={path}>
                      <Link
                        to={path}
                        className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-primary"
                      >
                        <span className="h-1 w-1 rounded-full bg-primary/0 transition group-hover:bg-primary" />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border/50 bg-card/50 p-5 shadow-sm backdrop-blur-sm">
                <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-foreground">
                  {t("footer.contact")}
                </h4>
                <ul className="space-y-4 text-sm text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Phone className="h-4 w-4" />
                    </span>
                    <span className="pt-1.5 leading-snug">+212 5 24 12 34 56</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Mail className="h-4 w-4" />
                    </span>
                    <a href={`mailto:${SITE_EMAIL}`} className="pt-1.5 leading-snug transition hover:text-primary">
                      {SITE_EMAIL}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <span className="pt-1.5 leading-snug">Marrakech, {t("footer.morocco")}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Hours — prominent card */}
            <div className="lg:col-span-3">
              <div className="h-full rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/[0.07] to-transparent p-6 shadow-lg shadow-primary/5 backdrop-blur-md">
                <h4 className="mb-5 font-display text-sm font-semibold uppercase tracking-wider text-foreground">
                  {t("footer.hours")}
                </h4>
                <ul className="space-y-4">
                  {[t("footer.week"), t("footer.sat"), t("footer.sun")].map((line) => (
                    <li
                      key={line}
                      className="flex items-center gap-3 rounded-xl border border-white/50 bg-white/40 px-3 py-2.5 text-sm text-muted-foreground backdrop-blur-sm"
                    >
                      <span className="h-2 w-2 shrink-0 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary))]" />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 text-xs text-muted-foreground sm:flex-row">
            <p>
              © {new Date().getFullYear()} {SITE_NAME}. {t("footer.rights")}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <button type="button" className="transition hover:text-primary">
                {t("footer.terms")}
              </button>
              <button type="button" className="transition hover:text-primary">
                {t("footer.privacy")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
