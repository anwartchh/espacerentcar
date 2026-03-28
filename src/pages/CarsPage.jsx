import { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";
import { useLanguage } from "../context/LanguageContext";
import CarCard from "../components/CarCard";
import { Filter, Search, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";

const CarsPage = () => {
  const { cars } = useApp();
  const { t } = useLanguage();
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("all");
  const [available, setAvailable] = useState("all");
  const [maxPrice, setMaxPrice] = useState(450);
  const [sortBy, setSortBy] = useState("name");
  const [page, setPage] = useState(1);
  const perPage = 6;

  const brands = useMemo(() => ["all", ...Array.from(new Set(cars.map((c) => c.brand))).sort()], [cars]);

  const filtered = useMemo(() => {
    let result = cars.filter((c) => {
      const matchSearch = `${c.brand} ${c.name}`.toLowerCase().includes(search.toLowerCase());
      const matchBrand = brand === "all" || c.brand === brand;
      const matchAvail = available === "all" || (available === "yes" ? c.available : !c.available);
      const matchPrice = c.pricePerDay <= maxPrice;
      return matchSearch && matchBrand && matchAvail && matchPrice;
    });
    if (sortBy === "price-low") result = [...result].sort((a, b) => a.pricePerDay - b.pricePerDay);
    else if (sortBy === "price-high") result = [...result].sort((a, b) => b.pricePerDay - a.pricePerDay);
    else if (sortBy === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
    else result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [cars, search, brand, available, maxPrice, sortBy]);

  const totalPages = Math.ceil(filtered.length / perPage) || 1;
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="min-h-screen pb-16 pt-24">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 text-center sm:text-start">
          <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            {t("carsPage.title")} <span className="text-gradient-primary">{t("carsPage.titleAccent")}</span>
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">{t("carsPage.subtitle")}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mb-8 overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white/80 via-card/90 to-primary/[0.04] p-1 shadow-xl shadow-primary/10 backdrop-blur-md"
        >
          <div className="rounded-[1.35rem] bg-card/50 px-4 py-5 sm:px-6 sm:py-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-foreground">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <SlidersHorizontal className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-foreground">{t("carsPage.filtersTitle")}</p>
                  <p className="text-xs text-muted-foreground">{t("carsPage.resultsCount", { count: filtered.length })}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-border/60 bg-background/80 px-3 py-1.5 text-xs font-medium text-muted-foreground">
                <Filter className="h-3.5 w-3.5 text-primary" />
                DH 200 — {maxPrice}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="relative sm:col-span-2">
                <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  placeholder={t("carsPage.searchPlaceholder")}
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  className="h-12 w-full rounded-2xl border border-border/80 bg-background/90 ps-10 pe-4 text-sm text-foreground shadow-inner outline-none ring-primary/15 transition placeholder:text-muted-foreground focus:border-primary/40 focus:ring-2 focus:ring-primary/25"
                />
              </div>

              <div className="relative">
                <label className="sr-only">{t("carsPage.allBrands")}</label>
                <select
                  value={brand}
                  onChange={(e) => {
                    setBrand(e.target.value);
                    setPage(1);
                  }}
                  className="h-12 w-full cursor-pointer appearance-none rounded-2xl border border-border/80 bg-background/90 px-4 pe-10 text-sm font-medium text-foreground shadow-sm outline-none ring-primary/15 transition focus:border-primary/40 focus:ring-2 focus:ring-primary/25"
                >
                  {brands.map((b) => (
                    <option key={b} value={b}>
                      {b === "all" ? t("carsPage.allBrands") : b}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground">▾</span>
              </div>

              <div className="relative">
                <label className="sr-only">{t("carsPage.statusAll")}</label>
                <select
                  value={available}
                  onChange={(e) => {
                    setAvailable(e.target.value);
                    setPage(1);
                  }}
                  className="h-12 w-full cursor-pointer appearance-none rounded-2xl border border-border/80 bg-background/90 px-4 pe-10 text-sm font-medium text-foreground shadow-sm outline-none ring-primary/15 transition focus:border-primary/40 focus:ring-2 focus:ring-primary/25"
                >
                  <option value="all">{t("carsPage.statusAll")}</option>
                  <option value="yes">{t("carsPage.statusYes")}</option>
                  <option value="no">{t("carsPage.statusNo")}</option>
                </select>
                <span className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground">▾</span>
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
              <div className="rounded-2xl border border-border/50 bg-background/60 p-4">
                <div className="mb-2 flex items-center justify-between text-xs font-medium text-muted-foreground">
                  <span>{t("carsPage.maxPriceLabel")}</span>
                  <span className="tabular-nums text-foreground">
                    DH {maxPrice}
                    {t("carsPage.perDayShort")}
                  </span>
                </div>
                <input
                  type="range"
                  min={200}
                  max={500}
                  step={5}
                  value={maxPrice}
                  onChange={(e) => {
                    setMaxPrice(+e.target.value);
                    setPage(1);
                  }}
                  className="h-2 w-full cursor-pointer accent-primary"
                />
                <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
                  <span>200</span>
                  <span>500</span>
                </div>
              </div>

              <div className="relative">
                <label className="sr-only">Sort</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-[4.5rem] w-full cursor-pointer appearance-none rounded-2xl border border-border/80 bg-background/90 px-4 pe-10 text-sm font-medium text-foreground shadow-sm outline-none ring-primary/15 transition focus:border-primary/40 focus:ring-2 focus:ring-primary/25 sm:h-full"
                >
                  <option value="name">{t("carsPage.sortName")}</option>
                  <option value="price-low">{t("carsPage.sortPriceLow")}</option>
                  <option value="price-high">{t("carsPage.sortPriceHigh")}</option>
                  <option value="rating">{t("carsPage.sortRating")}</option>
                </select>
                <span className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground">▾</span>
              </div>
            </div>
          </div>
        </motion.div>

        {paginated.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border bg-card/40 py-20 text-center">
            <p className="mx-auto max-w-md text-muted-foreground">{t("carsPage.empty")}</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {paginated.map((car, i) => (
              <CarCard key={car.id} car={car} index={i} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            <span className="me-2 text-xs text-muted-foreground">{t("carsPage.pageLabel")}</span>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i + 1)}
                className={`h-10 min-w-[2.5rem] rounded-xl text-sm font-medium transition-all ${
                  page === i + 1
                    ? "gradient-primary text-primary-foreground shadow-md shadow-primary/25"
                    : "border border-border bg-card text-foreground hover:bg-secondary"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CarsPage;
