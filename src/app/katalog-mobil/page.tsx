"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar/Navbar";
import FilterBar, { FilterCategory } from "@/components/FilterBar/FilterBar";
import CarCard, { CarData } from "@/components/CarCard/CarCard";
import Footer from "@/components/Footer/Footer";
import FAB from "@/components/FAB/FAB";
import BottomNav from "@/components/BottomNav/BottomNav";
import styles from "./page.module.css";

const CARS_MOCK: CarData[] = [
  {
    id: 1,
    name: "Toyota Avanza Veloz",
    year: 2023,
    transmission: "Manual/AT",
    seats: 7,
    fuel: "Bensin",
    pricePerDay: 350000,
    status: "available",
    badge: "Terlaris",
    image: "/cars/mpv.png",
    category: "MPV",
  },
  {
    id: 2,
    name: "Toyota Innova Zenix",
    year: 2024,
    transmission: "Automatic",
    seats: 7,
    fuel: "Hybrid",
    pricePerDay: 800000,
    status: "available",
    badge: "Hybrid",
    image: "/cars/mpv.png",
    category: "MPV",
  },
  {
    id: 3,
    name: "Toyota Fortuner GR Sport",
    year: 2023,
    transmission: "Automatic",
    seats: 7,
    fuel: "Diesel",
    pricePerDay: 750000,
    status: "limited",
    badge: "SUV",
    image: "/cars/suv.png",
    category: "SUV",
  },
  {
    id: 4,
    name: "Toyota Alphard Z",
    year: 2024,
    transmission: "Automatic",
    seats: 7,
    fuel: "Bensin",
    pricePerDay: 2500000,
    status: "available",
    badge: "Favorite",
    image: "/cars/luxury.png",
    category: "Luxury",
  },
  {
    id: 5,
    name: "Mitsubishi Pajero Sport",
    year: 2023,
    transmission: "Automatic",
    seats: 7,
    fuel: "Diesel",
    pricePerDay: 800000,
    status: "booked",
    badge: "SUV",
    image: "/cars/suv.png",
    category: "SUV",
  },
  {
    id: 6,
    name: "Honda Brio RS",
    year: 2022,
    transmission: "Manual/AT",
    seats: 5,
    fuel: "Bensin",
    pricePerDay: 250000,
    status: "available",
    badge: "Hemat",
    image: "/cars/economy.png",
    category: "Ekonomi",
  },
];

export default function KatalogMobilPage() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("Semua");

  const filteredCars = CARS_MOCK.filter((car) => {
    if (activeCategory === "Semua") return true;
    return car.category.toLowerCase() === activeCategory.toLowerCase();
  });

  return (
    <div className={styles.container}>
      <Navbar activeLink="katalog-mobil" />

      <main className={styles.mainContent}>
        <div className={styles.headerSection}>
          <h1 className={styles.title}>Katalog Mobil Mantap</h1>
          <p className={styles.subtitle}>
            Sewa mobil lepas kunci atau dengan pengemudi profesional. Armada bersih, terawat, dan siap menemani perjalanan Anda.
          </p>
        </div>

        <FilterBar active={activeCategory} onChange={setActiveCategory} />

        {filteredCars.length > 0 ? (
          <div className={styles.carGrid}>
            {filteredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        ) : (
          <div className={styles.noResults}>
            <p className={styles.noResultsTitle}>Tidak Ada Mobil Ditemukan</p>
            <p className={styles.noResultsText}>
              Maaf, kategori "{activeCategory}" saat ini tidak memiliki armada yang tersedia. Silakan pilih kategori lain.
            </p>
          </div>
        )}
      </main>

      <Footer />
      <BottomNav active="katalog" />
      <FAB />
    </div>
  );
}
