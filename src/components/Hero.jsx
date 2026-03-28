import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Clock, MapPin } from "lucide-react";
import heroBg from "../assets/hero-bg.jpg";
import { useLanguage } from "../context/LanguageContext";

const Hero = () => {
  const { t } = useLanguage();

  const features = [
    { icon: Shield, title: t("hero.f1t"), desc: t("hero.f1d") },
    { icon: Clock, title: t("hero.f2t"), desc: t("hero.f2d") },
    { icon: MapPin, title: t("hero.f3t"), desc: t("hero.f3d") },
  ];

  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBg} alt="" width={1920} height={1080} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/55 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_0%_50%,hsla(215,90%,45%,0.12),transparent_55%)]" />
      </div>

      <div className="container relative mx-auto px-4 py-28 sm:py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold text-primary-foreground backdrop-blur-md">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary-foreground" />
            {t("hero.badge")}
          </span>
          <h1 className="mb-6 font-display text-4xl font-bold leading-[1.15] text-primary-foreground sm:text-5xl lg:text-6xl">
            {t("hero.title1")}
            <br />
            <span className="text-primary-foreground/85">{t("hero.title2")}</span>
          </h1>
          <p className="mb-8 max-w-md text-base leading-relaxed text-primary-foreground/75">{t("hero.desc")}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/cars"
              className="gradient-primary inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/35"
            >
              {t("hero.ctaCars")}{" "}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-primary-foreground/25 bg-primary-foreground/12 px-6 py-3.5 text-sm font-semibold text-primary-foreground backdrop-blur-md transition hover:bg-primary-foreground/22"
            >
              {t("hero.ctaRegister")}
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="mt-14 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {features.map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 p-4 backdrop-blur-md"
            >
              <div className="rounded-xl bg-primary/25 p-2.5">
                <f.icon className="h-4 w-4 text-primary-foreground" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-primary-foreground">{f.title}</h3>
                <p className="text-xs text-primary-foreground/65">{f.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
