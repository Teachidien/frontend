"use client";

import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import FAB from "@/components/FAB/FAB";
import BottomNav from "@/components/BottomNav/BottomNav";
import styles from "./page.module.css";

type MotorStatus = "available" | "booked" | "limited" | "special";

interface MotorData {
  id: number;
  name: string;
  transmission: string;
  cc: number;
  fuel: string;
  year: number;
  pricePerDay: number;
  status: MotorStatus;
  image: string;
  type: "Matic" | "Manual" | "Sport" | "Trail";
}

const MOTORS: MotorData[] = [
  { id: 1, name: "Yamaha Nmax 155", transmission: "Matic", cc: 155, fuel: "Bensin", year: 2023, pricePerDay: 150000, status: "available", image: "/motors/nmax.png", type: "Matic" },
  { id: 2, name: "Honda PCX 160", transmission: "Matic", cc: 160, fuel: "Bensin", year: 2023, pricePerDay: 160000, status: "limited", image: "/motors/pcx.png", type: "Matic" },
  { id: 3, name: "Vespa Sprint S", transmission: "Matic", cc: 150, fuel: "Bensin", year: 2022, pricePerDay: 250000, status: "available", image: "/motors/vespa.png", type: "Matic" },
  { id: 4, name: "Honda Vario 160", transmission: "Matic", cc: 160, fuel: "Bensin", year: 2023, pricePerDay: 95000, status: "booked", image: "/motors/vario.png", type: "Matic" },
  { id: 5, name: "Honda Beat", transmission: "Matic", cc: 110, fuel: "Bensin", year: 2023, pricePerDay: 75000, status: "available", image: "/motors/beat.png", type: "Matic" },
  { id: 6, name: "Kawasaki Ninja 250", transmission: "Manual", cc: 250, fuel: "Bensin", year: 2022, pricePerDay: 350000, status: "special", image: "/motors/ninja.png", type: "Sport" },
  { id: 7, name: "Yamaha MT-25", transmission: "Manual", cc: 250, fuel: "Bensin", year: 2023, pricePerDay: 320000, status: "available", image: "/motors/ninja.png", type: "Sport" },
  { id: 8, name: "Honda CRF 150L", transmission: "Manual", cc: 150, fuel: "Bensin", year: 2022, pricePerDay: 280000, status: "limited", image: "/motors/nmax.png", type: "Trail" },
];

const STATUS_MAP: Record<MotorStatus, { label: string; cls: string }> = {
  available: { label: "AVAILABLE NOW", cls: styles.statusAvailable },
  booked: { label: "CURRENTLY BOOKED", cls: styles.statusBooked },
  limited: { label: "LIMITED STOCK", cls: styles.statusLimited },
  special: { label: "SPECIAL ORDER", cls: styles.statusSpecial },
};

const TYPES = ["Semua", "Matic", "Manual", "Sport", "Trail"] as const;
type TypeFilter = (typeof TYPES)[number];

function formatPrice(n: number) {
  return new Intl.NumberFormat("id-ID").format(n);
}

export default function KatalogMotorPage() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("Semua");

  const filtered = useMemo(() => {
    return MOTORS.filter((m) => {
      const matchType = typeFilter === "Semua" || m.type === typeFilter;
      const matchQuery = m.name.toLowerCase().includes(query.toLowerCase());
      return matchType && matchQuery;
    });
  }, [query, typeFilter]);

  return (
    <div className={styles.container}>
      <Navbar activeLink="katalog-motor" />

      <main className={styles.main}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Katalog Motor</h1>
          <p className={styles.subtitle}>
            Pilih kendaraan roda dua terbaik untuk mobilitas harian Anda dengan harga kompetitif dan kondisi armada prima.
          </p>
        </div>

        {/* Search + Filter Bar */}
        <div className={styles.searchBar}>
          <div className={styles.searchGroup}>
            <label className={styles.searchLabel}>Cari Motor</label>
            <div className={styles.searchInputWrap}>
              <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                id="motor-search"
                type="text"
                placeholder="Contoh: Nmax, Vespa..."
                className={styles.searchInput}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.filterGroup}>
            <label className={styles.searchLabel}>Tipe Transmisi</label>
            <select
              id="motor-type-filter"
              className={styles.select}
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as TypeFilter)}
            >
              {TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <button
            className={styles.filterBtn}
            onClick={() => { setQuery(""); setTypeFilter("Semua"); }}
          >
            Reset Filter
          </button>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className={styles.grid}>
            {filtered.map((motor) => {
              const status = STATUS_MAP[motor.status];
              const isBooked = motor.status === "booked";
              return (
                <article key={motor.id} className={styles.card}>
                  <div className={styles.imgWrapper}>
                    <div className={styles.imgPlaceholder}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={styles.imgIcon}>
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                        <path d="M8 12l2-4 2 4 2-4 2 4" />
                      </svg>
                    </div>
                    <span className={`${styles.statusBadge} ${status.cls}`}>{status.label}</span>
                  </div>
                  <div className={styles.body}>
                    <h3 className={styles.motorName}>{motor.name}</h3>
                    <div className={styles.specs}>
                      <span className={styles.spec}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13">
                          <circle cx="12" cy="12" r="3" />
                          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14" />
                        </svg>
                        {motor.transmission}
                      </span>
                      <span className={styles.spec}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13">
                          <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                          <polyline points="13 2 13 9 20 9" />
                        </svg>
                        {motor.cc} CC
                      </span>
                      <span className={styles.spec}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13">
                          <path d="M3 22h18M4 9h16M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18" />
                        </svg>
                        {motor.fuel}
                      </span>
                      <span className={styles.spec}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13">
                          <rect x="3" y="4" width="18" height="18" rx="2" />
                          <line x1="16" y1="2" x2="16" y2="6" />
                          <line x1="8" y1="2" x2="8" y2="6" />
                          <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        {motor.year}
                      </span>
                    </div>
                    <div className={styles.footer}>
                      <div>
                        <span className={styles.perHari}>Per Hari</span>
                        <span className={styles.price}>
                          Rp {formatPrice(Math.round(motor.pricePerDay / 1000))}rb
                        </span>
                      </div>
                      {isBooked ? (
                        <button className={styles.btnFull} disabled>Full</button>
                      ) : (
                        <button className={styles.btnSewa}>Sewa</button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>Motor tidak ditemukan</p>
            <p className={styles.emptyText}>Coba ubah kata kunci atau filter yang digunakan.</p>
          </div>
        )}
      </main>

      <Footer />
      <BottomNav active="katalog" />
      <FAB />
    </div>
  );
}
