import { useApp } from "../context/AppContext";
import { motion } from "framer-motion";
import { Calendar, XCircle } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const BookingsPage = () => {
  const { user, bookings, cars, cancelBooking } = useApp();
  const navigate = useNavigate();

  useEffect(() => { if (!user) navigate("/login"); }, [user, navigate]);
  if (!user) return null;

  const myBookings = bookings.filter((b) => b.userId === user.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const statusColors = {
    confirmed: "bg-primary/10 text-primary",
    completed: "bg-green-500/10 text-green-600",
    cancelled: "bg-destructive/10 text-destructive",
  };

  const statusLabels = {
    confirmed: "Confirmée",
    completed: "Complétée",
    cancelled: "Annulée",
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold text-foreground">Mes <span className="text-gradient-primary">réservations</span></h1>
          <p className="mt-2 text-muted-foreground">Gérez vos réservations</p>
        </motion.div>

        {myBookings.length === 0 ? (
          <div className="mt-16 text-center text-muted-foreground">
            <Calendar className="mx-auto mb-3 h-12 w-12 text-muted" />
            <p>Pas encore de réservations. Parcourez notre flotte pour commencer!</p>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {myBookings.map((b, i) => {
              const car = cars.find((c) => c.id === b.carId);
              if (!car) return null;
              return (
                <motion.div key={b.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm sm:flex-row sm:items-center">
                  <img src={car.image} alt={car.name} className="h-24 w-36 rounded-xl object-cover" loading="lazy" />
                  <div className="flex-1">
                    <h3 className="font-display font-semibold text-foreground">{car.brand} {car.name}</h3>
                    <p className="text-sm text-muted-foreground">{b.startDate} → {b.endDate}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[b.status]}`}>{statusLabels[b.status]}</span>
                    <span className="font-bold text-foreground">DH{b.totalPrice}</span>
                    {b.status === "confirmed" && (
                      <button onClick={() => { cancelBooking(b.id); toast.success("Réservation annulée"); }} className="rounded-xl border border-destructive/30 p-2 text-destructive hover:bg-destructive/10 transition-colors">
                        <XCircle className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingsPage;
