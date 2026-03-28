import { useParams, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { useLanguage } from "../context/LanguageContext";
import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Users, Fuel, Settings, Heart, ArrowLeft, Calendar, MessageSquare } from "lucide-react";
import { toast } from "sonner";

const CarDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const { cars, user, toggleFavorite, addBooking, addReview, bookings } = useApp();
  const car = cars.find((c) => c.id === id);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  const description =
    car?.descriptionAr != null && car?.descriptionFr != null
      ? language === "ar"
        ? car.descriptionAr
        : car.descriptionFr
      : car?.description ?? car?.descriptionFr ?? "";

  const transmissionLabel =
    car?.transmission === "Automatic" ? t("carCard.auto") : t("carCard.manual");
  const fuelLabel =
    car?.fuel === "Petrol"
      ? t("carCard.petrol")
      : car?.fuel === "Diesel"
        ? t("carCard.diesel")
        : car?.fuel === "Electric"
          ? t("carCard.electric")
          : t("carCard.hybrid");

  if (!car)
    return (
      <div className="flex min-h-screen items-center justify-center pt-24 text-muted-foreground">{t("detail.notFound")}</div>
    );

  const isFav = user?.favorites?.includes(car.id);

  const calcDays = () => {
    if (!startDate || !endDate) return 0;
    const diff = (new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24);
    return Math.max(0, diff);
  };
  const days = calcDays();
  const total = days * car.pricePerDay;
  const dayCount = Math.max(0, Math.ceil(days));

  const handleBook = () => {
    if (!user) {
      toast.error(t("detail.toastLogin"));
      navigate("/login");
      return;
    }
    if (!startDate || !endDate) {
      toast.error(t("detail.toastDates"));
      return;
    }
    if (days < 1) {
      toast.error(t("detail.toastRange"));
      return;
    }
    if (!car.available) {
      toast.error(t("detail.toastAvail"));
      return;
    }

    const hasConflict = bookings.some(
      (b) =>
        b.carId === car.id &&
        b.status !== "cancelled" &&
        new Date(startDate) < new Date(b.endDate) &&
        new Date(endDate) > new Date(b.startDate)
    );
    if (hasConflict) {
      toast.error(t("detail.toastConflict"));
      return;
    }

    addBooking({ carId: car.id, userId: user.id, startDate, endDate, totalPrice: total, status: "confirmed" });
    toast.success(t("detail.toastBookOk"));
    setStartDate("");
    setEndDate("");
  };

  const handleReview = () => {
    if (!user) {
      toast.error(t("detail.toastReviewLogin"));
      return;
    }
    if (!reviewComment.trim()) {
      toast.error(t("detail.toastReviewEmpty"));
      return;
    }
    addReview(car.id, reviewRating, reviewComment.trim());
    setReviewComment("");
    setReviewRating(5);
    toast.success(t("detail.toastReviewOk"));
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen pb-16 pt-24">
      <div className="container mx-auto px-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t("detail.back")}
        </button>

        <div className="grid gap-8 lg:grid-cols-5">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-3">
            <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/40 shadow-xl">
              <img src={car.image} alt={`${car.brand} ${car.name}`} width={800} height={600} className="w-full object-cover" />
              {user && (
                <button
                  type="button"
                  onClick={() => toggleFavorite(car.id)}
                  className="absolute end-4 top-4 rounded-full border border-white/40 bg-card/85 p-3 backdrop-blur-md transition hover:scale-110"
                >
                  <Heart className={`h-5 w-5 ${isFav ? "fill-destructive text-destructive" : "text-muted-foreground"}`} />
                </button>
              )}
            </div>

            <div className="mt-6">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{car.brand}</span>
                {!car.available && (
                  <span className="rounded-full bg-destructive/10 px-3 py-1 text-xs font-semibold text-destructive">
                    {t("detail.unavailable")}
                  </span>
                )}
              </div>
              <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                {car.brand} {car.name}
              </h1>
              <div className="mt-2 flex items-center gap-2">
                <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                <span className="font-medium text-foreground">{car.rating}</span>
                <span className="text-sm text-muted-foreground">
                  ({t("detail.reviewsCount", { n: car.reviews.length })})
                </span>
              </div>
              <p className="mt-4 leading-relaxed text-muted-foreground">{description}</p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  { icon: Users, label: t("detail.seats"), val: car.seats },
                  { icon: Settings, label: t("detail.transmission"), val: transmissionLabel },
                  { icon: Fuel, label: t("detail.fuel"), val: fuelLabel },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-border/60 bg-gradient-to-b from-card to-card/80 p-4 text-center shadow-sm"
                  >
                    <s.icon className="mx-auto mb-2 h-5 w-5 text-primary" />
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                    <div className="text-sm font-semibold text-foreground">{s.val}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-foreground">
                <MessageSquare className="h-5 w-5 text-primary" /> {t("detail.reviews")}
              </h2>
              {car.reviews.length === 0 && <p className="mt-4 text-sm text-muted-foreground">{t("detail.noReviews")}</p>}
              <div className="mt-4 space-y-3">
                {car.reviews.map((r) => (
                  <div key={r.id} className="rounded-2xl border border-border/60 bg-card/80 p-4 shadow-sm">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-xs font-bold text-primary-foreground">
                          {r.userName[0]}
                        </div>
                        <span className="text-sm font-medium text-foreground">{r.userName}</span>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`h-3.5 w-3.5 ${i < r.rating ? "fill-amber-400 text-amber-400" : "text-muted"}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{r.comment}</p>
                    <span className="mt-2 block text-xs text-muted-foreground">{r.date}</span>
                  </div>
                ))}
              </div>

              {user && (
                <div className="mt-6 rounded-2xl border border-border/60 bg-card/90 p-5 shadow-inner">
                  <h3 className="mb-3 text-sm font-semibold text-foreground">{t("detail.leaveReview")}</h3>
                  <div className="mb-3 flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <button key={i} type="button" onClick={() => setReviewRating(i + 1)}>
                        <Star
                          className={`h-5 w-5 transition-colors ${i < reviewRating ? "fill-amber-400 text-amber-400" : "text-muted hover:text-amber-300"}`}
                        />
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder={t("detail.reviewPlaceholder")}
                    className="w-full resize-none rounded-xl border border-border bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/25"
                    rows={3}
                  />
                  <button
                    type="button"
                    onClick={handleReview}
                    className="mt-3 rounded-xl bg-gradient-to-r from-primary to-accent px-5 py-2 text-sm font-semibold text-primary-foreground shadow-md transition hover:brightness-[1.02]"
                  >
                    {t("detail.submitReview")}
                  </button>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-2">
            <div className="sticky top-28 overflow-hidden rounded-3xl border border-white/50 bg-gradient-to-b from-card to-card/90 p-6 shadow-xl shadow-primary/10 backdrop-blur-sm">
              <div className="mb-6">
                <span className="text-3xl font-bold text-foreground">DH{car.pricePerDay}</span>
                <span className="text-xs text-muted-foreground">{t("carCard.perDay")}</span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    {t("detail.pickup")}
                  </label>
                  <input
                    type="date"
                    min={today}
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/25"
                  />
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    {t("detail.return")}
                  </label>
                  <input
                    type="date"
                    min={startDate || today}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/25"
                  />
                </div>
              </div>

              {days > 0 && (
                <div className="mt-6 space-y-2 border-t border-border pt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {t("detail.lineDays", { price: `DH${car.pricePerDay}`, days: dayCount || 1 })}
                    </span>
                    <span className="text-foreground">DH{Math.round(total)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{t("detail.insurance")}</span>
                    <span className="font-medium text-primary">{t("detail.free")}</span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-2 font-semibold">
                    <span className="text-foreground">{t("detail.total")}</span>
                    <span className="text-lg text-foreground">DH{Math.round(total)}</span>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleBook}
                disabled={!car.available}
                className="mt-6 w-full rounded-xl bg-gradient-to-r from-primary to-accent py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:brightness-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {car.available ? t("detail.book") : t("detail.unavailable")}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CarDetail;
