import { Fragment } from "react";
import Hero from "../components/Hero";
import CarCard from "../components/CarCard";
import { useApp } from "../context/AppContext";
import { useLanguage } from "../context/LanguageContext";
import { SITE_NAME } from "../constants/brand";
import { Link } from "react-router-dom";
import { ArrowRight, Search, Car, CalendarCheck, FileCheck, KeyRound, ChevronDown, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const ACCENTS = [
  "from-sky-400/25 via-primary/20 to-indigo-500/15",
  "from-blue-500/25 via-primary/22 to-cyan-500/12",
  "from-violet-400/20 via-primary/25 to-fuchsia-500/10",
  "from-amber-400/18 via-orange-500/12 to-primary/20",
  "from-emerald-400/15 via-teal-500/15 to-primary/22",
];

const STEP_ICONS = [Search, Car, CalendarCheck, FileCheck, KeyRound];

const Index = () => {
  const { cars } = useApp();
  const { t } = useLanguage();
  const featured = cars.filter((c) => c.available).slice(0, 6);

  const steps = STEP_ICONS.map((Icon, i) => ({
    Icon,
    step: String(i + 1).padStart(2, "0"),
    title: t(`home.s${i + 1}t`),
    desc: t(`home.s${i + 1}d`),
    accent: ACCENTS[i],
  }));

  const StepCard = ({ item, i }) => (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group relative min-w-0"
    >
      <div
        className="pointer-events-none absolute -inset-px rounded-[1.35rem] opacity-0 blur transition duration-500 group-hover:opacity-100"
        style={{
          background: `linear-gradient(135deg, hsla(215,90%,55%,0.35), hsla(230,85%,60%,0.2), transparent 70%)`,
        }}
      />

      <span
        className="pointer-events-none absolute -start-1 -top-1 select-none font-display text-[5.5rem] font-black leading-none text-primary/[0.07] transition-all duration-500 group-hover:text-primary/[0.11] sm:text-[6.5rem] lg:text-[5.25rem] xl:text-[6rem]"
        aria-hidden
      >
        {item.step}
      </span>

      <div
        className={`relative overflow-hidden rounded-[1.35rem] border border-white/80 bg-gradient-to-br ${item.accent} p-[1px] shadow-[0_24px_56px_-28px_hsla(215,90%,38%,0.35)] transition duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_32px_64px_-28px_hsla(215,90%,42%,0.45)]`}
      >
        <div className="relative overflow-hidden rounded-[1.3rem] bg-gradient-to-br from-white/98 via-white/92 to-card/95 p-6 sm:p-7">
          <div className="pointer-events-none absolute -end-8 -top-8 h-32 w-32 rounded-full bg-primary/[0.06] blur-2xl" />
          <div className="pointer-events-none absolute -bottom-6 start-1/4 h-24 w-24 rounded-full bg-accent/[0.05] blur-xl" />

          <div className="relative mb-5 flex items-start justify-between gap-3">
            <div className="relative">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary via-primary to-accent opacity-70 blur-md transition duration-500 group-hover:opacity-100" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-xl shadow-primary/35 ring-[3px] ring-white">
                <item.Icon className="h-7 w-7 shrink-0 text-primary-foreground drop-shadow-sm" strokeWidth={2} />
              </div>
            </div>
            <span className="relative rounded-full border border-primary/15 bg-gradient-to-r from-primary/12 to-accent/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-primary shadow-sm sm:text-[11px]">
              {t("home.step")} {item.step}
            </span>
          </div>

          <h3 className="relative mb-2.5 font-display text-base font-bold leading-snug text-foreground sm:text-lg">{item.title}</h3>
          <p className="relative text-sm leading-relaxed text-muted-foreground">{item.desc}</p>

          <div className="relative mt-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
            <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary/90">
              {SITE_NAME}
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div>
      <Hero />

      <section className="relative overflow-hidden px-4 py-16 sm:py-20 lg:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,hsla(215,90%,52%,0.14),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_100%_50%,hsla(230,85%,60%,0.08),transparent_45%)]" />
        <div className="container relative mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mb-12 max-w-3xl text-center lg:mb-16"
          >
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-gradient-to-r from-primary/10 via-white/60 to-accent/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-primary shadow-md backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              {t("home.stepsBadge")}
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
              {t("home.howTitle")}{" "}
              <span className="text-gradient-primary">{t("home.howAccent")}</span>
            </h2>
            <p className="mt-3 text-base text-muted-foreground sm:text-lg">{t("home.howSub")}</p>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground/90 sm:text-base">
              {t("home.stepsLead")}
            </p>
          </motion.div>

          <div className="steps-journey-shell relative mx-auto max-w-[1600px] px-4 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
            <div className="relative z-10">
              {/* Mobile */}
              <div className="mx-auto max-w-lg space-y-7 lg:hidden">
                {steps.map((item, i) => (
                  <Fragment key={item.step}>
                    <StepCard item={item} i={i} />
                    {i < steps.length - 1 && (
                      <div className="flex justify-center" aria-hidden>
                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 bg-white/60 shadow-inner backdrop-blur-sm">
                          <ChevronDown className="h-5 w-5 text-primary/50" strokeWidth={2} />
                        </div>
                      </div>
                    )}
                  </Fragment>
                ))}
              </div>

              {/* Desktop grid */}
              <div className="mx-auto hidden max-w-[1600px] gap-5 lg:grid lg:grid-cols-3 lg:gap-6 xl:grid-cols-5 xl:gap-5">
                {steps.map((item, i) => (
                  <StepCard key={item.step} item={item} i={i} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 flex items-end justify-between gap-4"
        >
          <div>
            <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
              {t("home.popularTitle")}{" "}
              <span className="text-gradient-primary">{t("home.popularAccent")}</span>
            </h2>
            <p className="mt-2 text-muted-foreground">{t("home.popularSub")}</p>
          </div>
          <Link
            to="/cars"
            className="hidden items-center gap-1.5 text-sm font-medium text-primary transition hover:gap-2 hover:underline sm:flex"
          >
            {t("home.seeAll")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((car, i) => (
            <CarCard key={car.id} car={car} index={i} />
          ))}
        </div>

        <Link
          to="/cars"
          className="mt-8 flex items-center justify-center gap-1.5 text-sm font-medium text-primary transition hover:gap-2 hover:underline sm:hidden"
        >
          {t("home.seeAllMobile")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
        </Link>
      </section>
    </div>
  );
};

export default Index;
