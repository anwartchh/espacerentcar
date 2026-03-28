import React, { createContext, useContext, useState } from "react";

const AppContext = createContext();

/** Fleet: common Moroccan-market models, ~200–450 DH/day */
const SEED_CARS = [
  {
    id: "1",
    brand: "Dacia",
    name: "Sandero",
    descriptionFr: "Citadine économique et fiable, parfaite pour la ville et les petits trajets.",
    descriptionAr: "سيارة مدنية موثوقة واقتصادية، مثالية للمدينة والمسافات القصيرة.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/d/de/2019_Dacia_Sandero_Stepway_Techroad_Front.jpg",
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    available: true,
    pricePerDay: 220,
    rating: 4.7,
    reviews: [
      {
        id: "r1",
        userName: "Youssef",
        rating: 5,
        comment: "Parfaite pour Casa, consommation raisonnable.",
        date: "2025-01-12",
      },
    ],
  },
  {
    id: "2",
    brand: "Dacia",
    name: "Duster",
    descriptionFr: "SUV compact, bon coffre et confort pour route et chemins secondaires.",
    descriptionAr: "دفع رباعي مدمج، صندوق واسع وراحة للطريق والمسالك الفرعية.",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c2/2018_Dacia_Duster_Comfort_1.6.jpg",
    seats: 5,
    transmission: "Manual",
    fuel: "Diesel",
    available: true,
    pricePerDay: 380,
    rating: 4.8,
    reviews: [],
  },
  {
    id: "3",
    brand: "Renault",
    name: "Clio",
    descriptionFr: "Citadine polyvalente, agréable en ville et stable sur autoroute.",
    descriptionAr: "سيارة مدنية متعددة الاستعمال، مريحة في المدينة ومستقرة على الطريق السيار.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/c/c6/Renault_Clio_V_%282023%29_1X7A1577.jpg",
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    available: true,
    pricePerDay: 260,
    rating: 4.6,
    reviews: [],
  },
  {
    id: "4",
    brand: "Peugeot",
    name: "208",
    descriptionFr: "Citadine moderne, bon équipement et conduite souple au quotidien.",
    descriptionAr: "سيارة حديثة، تجهيز جيد وقيادة مريحة يومياً.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/2/24/2019_Peugeot_208_GT_Line_PureTech_Automatic_1.2_Front.jpg",
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    available: true,
    pricePerDay: 240,
    rating: 4.5,
    reviews: [],
  },
  {
    id: "5",
    brand: "Peugeot",
    name: "308",
    descriptionFr: "Berline compacte confortable, idéale famille et longs trajets.",
    descriptionAr: "سيدان مدمجة مريحة، مناسبة للعائلة والمسافات الطويلة.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/9/9b/2022_-_Peugeot_308_III_%28C%29_-_196.jpg",
    seats: 5,
    transmission: "Automatic",
    fuel: "Diesel",
    available: true,
    pricePerDay: 320,
    rating: 4.7,
    reviews: [],
  },
  {
    id: "6",
    brand: "Fiat",
    name: "Tipo",
    descriptionFr: "Grande citadine spacieuse, bon rapport habitabilité / prix.",
    descriptionAr: "سيارة مدنية واسعة، مساحة جيدة مقابل السعر.",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Fiat_Tipo_Cross_1X7A0340.jpg",
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    available: true,
    pricePerDay: 210,
    rating: 4.4,
    reviews: [],
  },
  {
    id: "7",
    brand: "Renault",
    name: "Symbol",
    descriptionFr: "Berline d’entrée de gamme, sobre et facile à garer.",
    descriptionAr: "سيدان اقتصادية، خفيفة الاستهلاك وسهلة الركن.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/f/fc/Renault_Symbol_front_wdebut_Moscow_autoshow_2008_27_08_%28cropped%29.jpg",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    available: true,
    pricePerDay: 200,
    rating: 4.3,
    reviews: [],
  },
  {
    id: "8",
    brand: "Dacia",
    name: "Logan",
    descriptionFr: "Berline familiale économique, coffre volumineux.",
    descriptionAr: "سيدان عائلية اقتصادية، صندوق أمتعة واسع.",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d5/2023_Dacia_Logan_III_IMG_9678.jpg",
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    available: true,
    pricePerDay: 230,
    rating: 4.5,
    reviews: [],
  },
  {
    id: "9",
    brand: "Peugeot",
    name: "2008",
    descriptionFr: "SUV urbain compact, position de conduite haute et look moderne.",
    descriptionAr: "دفع رباعي مدني مدمج، وضعية قيادة مرتفعة ومظهر عصري.",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e9/Peugeot_2008_B_Facelift_IMG_1185.jpg",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    available: true,
    pricePerDay: 420,
    rating: 4.6,
    reviews: [],
  },
  {
    id: "10",
    brand: "Renault",
    name: "Mégane",
    descriptionFr: "Berline confortable, bon compromis pour route et usage mixte.",
    descriptionAr: "سيدان مريحة، توازن جيد بين الطريق والاستعمال المختلط.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/9/9c/2017_Renault_Megane_Dynamique_S_NAV_DC_1.5_Front.jpg",
    seats: 5,
    transmission: "Manual",
    fuel: "Diesel",
    available: false,
    pricePerDay: 350,
    rating: 4.5,
    reviews: [],
  },
  {
    id: "11",
    brand: "Ford",
    name: "Fiesta",
    descriptionFr: "Citadine agile, idéale pour le centre-ville et le stationnement serré.",
    descriptionAr: "سيارة مدنية رشيقة، مثالية لوسط المدينة والركن الضيق.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/1/1b/Ford_Fiesta_2018_S_Plus_1.6_in_Montevideo_%28front%29.jpg",
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    available: true,
    pricePerDay: 268,
    rating: 4.5,
    reviews: [],
  },
  {
    id: "12",
    brand: "Ford",
    name: "Focus",
    descriptionFr: "Compacte dynamique, bonne tenue de route et habitacle bien fini.",
    descriptionAr: "سيارة مدمجة ديناميكية، تماسك جيد وتصميم داخلي أنيق.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/7/7b/2019_Ford_Focus_Active_Ecoboost_1.0_Front_%281%29.jpg",
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    available: true,
    pricePerDay: 312,
    rating: 4.6,
    reviews: [],
  },
  {
    id: "13",
    brand: "Hyundai",
    name: "i10",
    descriptionFr: "Micro-citadine économique, facile à manoeuvrer et sobre.",
    descriptionAr: "سيارة صغيرة اقتصادية، سهلة المناورة ومنخفضة الاستهلاك.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/0/07/2017_Hyundai_i10_Premium_SE_Automatic_1.2_Front.jpg",
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    available: true,
    pricePerDay: 218,
    rating: 4.4,
    reviews: [],
  },
  {
    id: "14",
    brand: "Hyundai",
    name: "i20",
    descriptionFr: "Citadine polyvalente, équipements modernes et fiabilité reconnue.",
    descriptionAr: "سيارة مدنية متعددة الاستعمال، تجهيزات حديثة وموثوقية معروفة.",
    image: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Hyundai_i20_Active_front.jpg",
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    available: true,
    pricePerDay: 246,
    rating: 4.5,
    reviews: [],
  },
  {
    id: "15",
    brand: "Opel",
    name: "Corsa",
    descriptionFr: "Citadine européenne, compacte et confortable au quotidien.",
    descriptionAr: "سيارة مدنية أوروبية، مدمجة ومريحة للاستعمال اليومي.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/5/5f/Opel_Corsa_F_%282019_-_2022%29_%2852058097495%29.jpg",
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    available: true,
    pricePerDay: 258,
    rating: 4.4,
    reviews: [],
  },
  {
    id: "16",
    brand: "Opel",
    name: "Astra",
    descriptionFr: "Berline compacte, confort routier et ligne élégante.",
    descriptionAr: "سيدان مدمجة، راحة على الطريق وخط أنيق.",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c0/Opel_Astra_L_1X7A6738.jpg",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    available: true,
    pricePerDay: 338,
    rating: 4.6,
    reviews: [],
  },
];

const SEED_USERS = [
  { id: "u-admin", name: "Admin", email: "admin@espacerentcar.ma", role: "admin", favorites: [] },
  { id: "u-james", name: "James", email: "james@example.com", role: "user", favorites: ["1", "4"] },
];

const SEED_BOOKINGS = [
  {
    id: "b1",
    carId: "5",
    userId: "u-james",
    startDate: "2025-02-01",
    endDate: "2025-02-05",
    totalPrice: 1280,
    status: "completed",
    createdAt: "2025-01-20",
  },
];

export const AppProvider = ({ children }) => {
  const [state, setState] = useState({});
  const [cars, setCars] = useState(SEED_CARS);
  const [bookings, setBookings] = useState(SEED_BOOKINGS);
  const [users, setUsers] = useState(SEED_USERS);
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    const normalized = email.trim().toLowerCase();
    const found = users.find((u) => u.email.toLowerCase() === normalized);
    if (found) {
      setUser({ ...found });
      return true;
    }
    return false;
  };

  const register = (name, email, password) => {
    const normalized = email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === normalized)) return false;
    const newUser = {
      id: `u-${Date.now()}`,
      name: name.trim(),
      email: normalized,
      role: "user",
      favorites: [],
    };
    setUsers((prev) => [...prev, newUser]);
    setUser(newUser);
    return true;
  };

  const logout = () => setUser(null);

  const syncUserFavorites = (userId, favorites) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, favorites } : u)));
  };

  const toggleFavorite = (carId) => {
    if (!user) return;
    const next = user.favorites.includes(carId)
      ? user.favorites.filter((id) => id !== carId)
      : [...user.favorites, carId];
    syncUserFavorites(user.id, next);
    setUser({ ...user, favorites: next });
  };

  const addBooking = (booking) => {
    const id = `b-${Date.now()}`;
    const createdAt = new Date().toISOString().split("T")[0];
    setBookings((prev) => [...prev, { ...booking, id, createdAt }]);
  };

  const cancelBooking = (bookingId) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: "cancelled" } : b))
    );
  };

  const addReview = (carId, rating, comment) => {
    if (!user) return;
    const review = {
      id: `r-${Date.now()}`,
      userName: user.name,
      rating,
      comment,
      date: new Date().toISOString().split("T")[0],
    };
    setCars((prev) =>
      prev.map((c) => {
        if (c.id !== carId) return c;
        const newReviews = [...c.reviews, review];
        const avg = newReviews.reduce((s, r) => s + r.rating, 0) / newReviews.length;
        return { ...c, reviews: newReviews, rating: Math.round(avg * 10) / 10 };
      })
    );
  };

  const addCar = (form) => {
    const id = `car-${Date.now()}`;
    const desc = form.description || "";
    const newCar = {
      id,
      name: form.name,
      brand: form.brand,
      pricePerDay: Number(form.pricePerDay) || 0,
      descriptionFr: desc,
      descriptionAr: desc,
      seats: Number(form.seats) || 5,
      transmission: form.transmission || "Automatic",
      fuel: form.fuel || "Petrol",
      available: form.available !== false,
      image:
        form.image ||
        "https://upload.wikimedia.org/wikipedia/commons/2/24/2019_Peugeot_208_GT_Line_PureTech_Automatic_1.2_Front.jpg",
      rating: 4.5,
      reviews: [],
    };
    setCars((prev) => [...prev, newCar]);
  };

  const updateCar = (carId, form) => {
    setCars((prev) =>
      prev.map((c) => {
        if (c.id !== carId) return c;
        const prevDesc = c.descriptionFr ?? c.description;
        const desc = form.description !== undefined && form.description !== null ? form.description : prevDesc;
        return {
          ...c,
          name: form.name ?? c.name,
          brand: form.brand ?? c.brand,
          pricePerDay: Number(form.pricePerDay) ?? c.pricePerDay,
          descriptionFr: desc,
          descriptionAr: desc,
          seats: Number(form.seats) ?? c.seats,
          transmission: form.transmission ?? c.transmission,
          fuel: form.fuel ?? c.fuel,
          available: form.available ?? c.available,
          image: form.image ?? c.image,
          reviews: c.reviews,
        };
      })
    );
  };

  const deleteCar = (carId) => {
    setCars((prev) => prev.filter((c) => c.id !== carId));
  };

  const value = {
    state,
    setState,
    user,
    setUser,
    cars,
    bookings,
    login,
    register,
    logout,
    toggleFavorite,
    addBooking,
    cancelBooking,
    addReview,
    deleteCar,
    updateCar,
    addCar,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => useContext(AppContext);
