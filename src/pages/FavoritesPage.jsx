import { useApp } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import CarCard from "../components/CarCard";

const FavoritesPage = () => {
  const { user, cars } = useApp();
  const navigate = useNavigate();

  useEffect(() => { if (!user) navigate("/login"); }, [user, navigate]);
  if (!user) return null;

  const favCars = cars.filter((c) => user.favorites.includes(c.id));

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold text-foreground">Mes <span className="text-gradient-primary">favoris</span></h1>
          <p className="mt-2 text-muted-foreground">Les voitures que vous avez sauvegardées</p>
        </motion.div>

        {favCars.length === 0 ? (
          <div className="mt-16 text-center text-muted-foreground">
            <Heart className="mx-auto mb-3 h-12 w-12 text-muted" />
            <p>Aucun favori pour le moment. Cliquez sur l'icône cœur sur n'importe quelle voiture pour la sauvegarder!</p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {favCars.map((car, i) => <CarCard key={car.id} car={car} index={i} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;
