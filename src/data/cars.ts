import car1 from "@/assets/car1.jpg";
import car2 from "@/assets/car2.jpg";
import car3 from "@/assets/car3.jpg";
import car4 from "@/assets/car4.jpg";
import car5 from "@/assets/car5.jpg";
import car6 from "@/assets/car6.jpg";

export const carsData = [
  {
    id: "1",
    name: "Clio",
    brand: "Renault",
    pricePerDay: 368,
    available: true,
    image: car1,
    description: "La Renault Clio est la voiture idéale pour la ville. Compacte, économe en carburant et dotée de la technologie moderne. Parfaite pour les aventures urbaines et les trajets quotidiens.",
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    rating: 4.5,
    reviews: [
      { id: "r1", userId: "u2", userName: "James W.", rating: 5, comment: "Excellente petite voiture, parfaite pour la ville!", date: "2026-03-10" },
      { id: "r2", userId: "u3", userName: "Sarah M.", rating: 4, comment: "Très économique et facile à garer.", date: "2026-03-05" },
    ],
  },
  {
    id: "2",
    name: "208",
    brand: "Peugeot",
    pricePerDay: 420,
    available: true,
    image: car2,
    description: "La Peugeot 208 combine le style et la substance. Son design audacieux, son intérieur i-Cockpit et sa conduite douce rendent chaque trajet agréable.",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    rating: 4.6,
    reviews: [
      { id: "r3", userId: "u2", userName: "James W.", rating: 5, comment: "J'adore le design intérieur, très moderne.", date: "2026-02-20" },
    ],
  },
  {
    id: "3",
    name: "308",
    brand: "Peugeot",
    pricePerDay: 525,
    available: true,
    image: car3,
    description: "La Peugeot 308 offre une expérience de conduite premium dans le segment compact. Spacieuse, raffinée et efficace pour les trajets plus longs.",
    seats: 5,
    transmission: "Automatic",
    fuel: "Diesel",
    rating: 4.4,
    reviews: [
      { id: "r4", userId: "u3", userName: "Sarah M.", rating: 4, comment: "Confortable pour les longs trajets, excellente économie de carburant.", date: "2026-03-15" },
    ],
  },
  {
    id: "4",
    name: "Tucson",
    brand: "Hyundai",
    pricePerDay: 683,
    available: true,
    image: car4,
    description: "Le Hyundai Tucson est un SUV élégant et spacieux. Avec son design frappant et ses fonctionnalités avancées, il est parfait pour les familles et les voyages.",
    seats: 5,
    transmission: "Automatic",
    fuel: "Hybrid",
    rating: 4.7,
    reviews: [
      { id: "r5", userId: "u2", userName: "James W.", rating: 5, comment: "Spacieux et confortable, excellent pour un voyage en famille.", date: "2026-01-25" },
    ],
  },
  {
    id: "5",
    name: "Sandero",
    brand: "Dacia",
    pricePerDay: 263,
    available: true,
    image: car5,
    description: "La Dacia Sandero offre un rapport qualité-prix imbattable. Fiable, pratique et remarquablement bien équipée — le choix intelligent pour les locations économiques.",
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    rating: 4.3,
    reviews: [],
  },
  {
    id: "6",
    name: "Golf",
    brand: "Volkswagen",
    pricePerDay: 578,
    available: false,
    image: car6,
    description: "La Volkswagen Golf est un véritable polyvalent. Sa dynamique de conduite raffinée, sa qualité de fabrication et son design emblématique en font un choix intemporel.",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    rating: 4.8,
    reviews: [
      { id: "r6", userId: "u3", userName: "Sarah M.", rating: 5, comment: "Le référence des compactes, lisse et silencieuse.", date: "2026-03-20" },
    ],
  },
];

export const defaultUsers: User[] = [
  { id: "admin1", name: "Admin", email: "admin@espacerentcar.ma", role: "admin", favorites: [] },
  { id: "u2", name: "James Wilson", email: "james@example.com", role: "user", favorites: ["1", "4"] },
  { id: "u3", name: "Sarah Mitchell", email: "sarah@example.com", role: "user", favorites: ["6"] },
];

export const defaultBookings: Booking[] = [
  { id: "b1", carId: "1", userId: "u2", startDate: "2026-03-15", endDate: "2026-03-18", totalPrice: 1104, status: "completed", createdAt: "2026-03-14" },
  { id: "b2", carId: "3", userId: "u3", startDate: "2026-03-20", endDate: "2026-03-22", totalPrice: 1050, status: "confirmed", createdAt: "2026-03-19" },
  { id: "b3", carId: "4", userId: "u2", startDate: "2026-03-25", endDate: "2026-03-27", totalPrice: 1366, status: "confirmed", createdAt: "2026-03-24" },
];
