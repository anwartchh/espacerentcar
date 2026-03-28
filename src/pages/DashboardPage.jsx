import { useApp } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Car, Users, CalendarDays, DollarSign, Trash2, Edit, Plus, X } from "lucide-react";
import { toast } from "sonner";

const DashboardPage = () => {
  const { user, cars, bookings, deleteCar, updateCar, addCar } = useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState("stats");
  const [showAdd, setShowAdd] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: "", brand: "", pricePerDay: 0, description: "", seats: 5, transmission: "Automatic", fuel: "Petrol", available: true, image: "" });

  useEffect(() => { if (!user || user.role !== "admin") navigate("/"); }, [user, navigate]);
  if (!user || user.role !== "admin") return null;

  const totalRevenue = bookings.filter((b) => b.status !== "cancelled").reduce((s, b) => s + b.totalPrice, 0);
  const totalBookings = bookings.filter((b) => b.status !== "cancelled").length;

  const stats = [
    { icon: Car, label: "Total Cars", value: cars.length, color: "text-primary" },
    { icon: CalendarDays, label: "Bookings", value: totalBookings, color: "text-blue-500" },
    { icon: DollarSign, label: "Revenue", value: `€${totalRevenue.toLocaleString()}`, color: "text-green-500" },
    { icon: Users, label: "Active", value: bookings.filter((b) => b.status === "confirmed").length, color: "text-amber-500" },
  ];

  const handleSaveCar = () => {
    if (!form.name || !form.brand) { toast.error("Name and brand required"); return; }
    if (editId) {
      updateCar(editId, form);
      toast.success("Car updated");
      setEditId(null);
    } else {
      addCar(form);
      toast.success("Car added");
    }
    setShowAdd(false);
    setForm({ name: "", brand: "", pricePerDay: 0, description: "", seats: 5, transmission: "Automatic", fuel: "Petrol", available: true, image: "" });
  };

  const startEdit = (carId) => {
    const c = cars.find((x) => x.id === carId);
    if (!c) return;
    setForm({
      name: c.name,
      brand: c.brand,
      pricePerDay: c.pricePerDay,
      description: c.descriptionFr ?? c.description ?? "",
      seats: c.seats,
      transmission: c.transmission,
      fuel: c.fuel,
      available: c.available,
      image: c.image,
    });
    setEditId(carId);
    setShowAdd(true);
  };

  const tabs = [
    { key: "stats", label: "Statistics" },
    { key: "cars", label: "Manage Cars" },
    { key: "bookings", label: "All Bookings" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold text-foreground">Admin <span className="text-gradient-primary">Dashboard</span></h1>
        </motion.div>

        <div className="mt-6 flex gap-1 bg-secondary rounded-xl p-1 w-fit">
          {tabs.map((t) => (
            <button key={t.key} onClick={() => setTab(t.key)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${tab === t.key ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === "stats" && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                <div className={`mb-3 h-10 w-10 rounded-xl bg-secondary flex items-center justify-center`}>
                  <s.icon className={`h-5 w-5 ${s.color}`} />
                </div>
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className="text-2xl font-bold text-foreground">{s.value}</p>
              </motion.div>
            ))}
          </div>
        )}

        {tab === "cars" && (
          <div className="mt-8">
            <button onClick={() => { setShowAdd(true); setEditId(null); setForm({ name: "", brand: "", pricePerDay: 0, description: "", seats: 5, transmission: "Automatic", fuel: "Petrol", available: true, image: "" }); }} className="mb-6 flex items-center gap-2 rounded-xl gradient-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:shadow-md transition-all">
              <Plus className="h-4 w-4" /> Add Car
            </button>

            {showAdd && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mb-6 rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-semibold text-foreground">{editId ? "Edit Car" : "Add New Car"}</h3>
                  <button onClick={() => setShowAdd(false)}><X className="h-5 w-5 text-muted-foreground" /></button>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input placeholder="Car Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all" />
                  <input placeholder="Brand" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className="rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all" />
                  <input type="number" placeholder="Price/day" value={form.pricePerDay || ""} onChange={(e) => setForm({ ...form, pricePerDay: +e.target.value })} className="rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all" />
                  <input type="number" placeholder="Seats" value={form.seats} onChange={(e) => setForm({ ...form, seats: +e.target.value })} className="rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all" />
                  <select value={form.transmission} onChange={(e) => setForm({ ...form, transmission: e.target.value })} className="rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all">
                    <option>Automatic</option><option>Manual</option>
                  </select>
                  <select value={form.fuel} onChange={(e) => setForm({ ...form, fuel: e.target.value })} className="rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all">
                    <option>Petrol</option><option>Diesel</option><option>Electric</option><option>Hybrid</option>
                  </select>
                  <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="sm:col-span-2 rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none transition-all" />
                  <label className="flex items-center gap-2 text-sm text-foreground">
                    <input type="checkbox" checked={form.available} onChange={(e) => setForm({ ...form, available: e.target.checked })} className="accent-primary" />
                    Available
                  </label>
                </div>
                <button onClick={handleSaveCar} className="mt-4 rounded-xl gradient-primary px-6 py-2 text-sm font-semibold text-primary-foreground shadow-sm hover:shadow-md transition-all">
                  {editId ? "Update" : "Add"} Car
                </button>
              </motion.div>
            )}

            <div className="space-y-3">
              {cars.map((c) => (
                <div key={c.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm sm:flex-row sm:items-center">
                  <img src={c.image} alt={c.name} className="h-16 w-24 rounded-xl object-cover" loading="lazy" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm text-foreground">{c.brand} {c.name}</h4>
                    <p className="text-xs text-muted-foreground">€{c.pricePerDay}/day · {c.available ? "Available" : "Unavailable"}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(c.id)} className="rounded-xl border border-border p-2 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"><Edit className="h-4 w-4" /></button>
                    <button onClick={() => { deleteCar(c.id); toast.success("Car deleted"); }} className="rounded-xl border border-destructive/30 p-2 text-destructive hover:bg-destructive/10 transition-colors"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "bookings" && (
          <div className="mt-8 space-y-3">
            {bookings.length === 0 && <p className="text-center text-muted-foreground py-10">No bookings yet.</p>}
            {bookings.sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((b) => {
              const car = cars.find((c) => c.id === b.carId);
              const statusColors = {
                confirmed: "bg-primary/10 text-primary",
                completed: "bg-green-500/10 text-green-600",
                cancelled: "bg-destructive/10 text-destructive",
              };
              return (
                <div key={b.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm sm:flex-row sm:items-center">
                  {car && <img src={car.image} alt={car.name} className="h-14 w-20 rounded-xl object-cover" loading="lazy" />}
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{car ? `${car.brand} ${car.name}` : "Unknown"}</p>
                    <p className="text-xs text-muted-foreground">{b.startDate} → {b.endDate} · User: {b.userId}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[b.status]}`}>{b.status}</span>
                  <span className="font-bold text-foreground">€{b.totalPrice}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
