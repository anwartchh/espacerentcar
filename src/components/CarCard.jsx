import { Link } from "react-router-dom";
import { Heart, Star, Users, Fuel, Settings } from "lucide-react";
import { motion } from "framer-motion";
import { useApp } from "../context/AppContext";
import { useLanguage } from "../context/LanguageContext";

const CarCard = ({ car, index = 0 }) => {
  const { user, toggleFavorite } = useApp();
  const { t, language } = useLanguage();
  const isFav = user?.favorites?.includes(car.id);
  const desc =
    car.descriptionAr != null && car.descriptionFr != null
      ? language === "ar"
        ? car.descriptionAr
        : car.descriptionFr
      : car.description ?? car.descriptionFr ?? "";

  const transmissionLabel =
    car.transmission === "Automatic" ? t("carCard.auto") : t("carCard.manual");
  const fuelLabel =
    car.fuel === "Petrol"
      ? t("carCard.petrol")
      : car.fuel === "Diesel"
        ? t("carCard.diesel")
        : car.fuel === "Electric"
          ? t("carCard.electric")
          : t("carCard.hybrid");

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="group card-hover overflow-hidden rounded-2xl border border-border/80 bg-card/90 shadow-sm backdrop-blur-sm"
    >
      <div className="relative overflow-hidden">
        <img
          src={car.image}
          alt={`${car.brand} ${car.name}`}
          loading="lazy"
          width={800}
          height={600}
          className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {!car.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/60 backdrop-blur-sm">
            <span className="rounded-full bg-destructive px-4 py-1 text-xs font-semibold text-destructive-foreground">
              {t("carCard.unavailable")}
            </span>
          </div>
        )}
        {user && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(car.id);
            }}
            className="absolute end-3 top-3 rounded-full border border-white/30 bg-card/85 p-2 backdrop-blur-md transition-all hover:scale-110 hover:bg-card"
          >
            <Heart className={`h-4 w-4 ${isFav ? "fill-destructive text-destructive" : "text-muted-foreground"}`} />
          </button>
        )}
      </div>

      <div className="p-5">
        <div className="mb-1 flex items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-wide text-primary">{car.brand}</span>
          <div className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="text-sm font-medium text-foreground">{car.rating}</span>
          </div>
        </div>

        <h3 className="mb-2 font-display text-lg font-bold text-foreground">
          {car.brand} {car.name}
        </h3>

        <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">{desc}</p>

        <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1 rounded-md bg-secondary/90 px-2 py-1">
            <Users className="h-3 w-3" /> {car.seats}
          </span>
          <span className="flex items-center gap-1 rounded-md bg-secondary/90 px-2 py-1">
            <Settings className="h-3 w-3" /> {transmissionLabel}
          </span>
          <span className="flex items-center gap-1 rounded-md bg-secondary/90 px-2 py-1">
            <Fuel className="h-3 w-3" /> {fuelLabel}
          </span>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-4">
          <div>
            <span className="text-2xl font-bold text-foreground">DH{car.pricePerDay}</span>
            <span className="text-xs text-muted-foreground">{t("carCard.perDay")}</span>
          </div>
          <Link
            to={`/cars/${car.id}`}
            className="rounded-xl bg-gradient-to-r from-primary to-accent px-4 py-2 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            {t("carCard.details")}
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default CarCard;
