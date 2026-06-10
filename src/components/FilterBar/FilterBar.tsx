"use client";

import styles from "./FilterBar.module.css";

export type FilterCategory = "Semua" | "MPV" | "SUV" | "Luxury" | "Ekonomi";

interface FilterBarProps {
  active: FilterCategory;
  onChange: (category: FilterCategory) => void;
}

const CATEGORIES: FilterCategory[] = ["Semua", "MPV", "SUV", "Luxury", "Ekonomi"];

export default function FilterBar({ active, onChange }: FilterBarProps) {
  return (
    <div className={styles.wrapper}>
      <span className={styles.label}>KATEGORI:</span>
      <div className={styles.scrollContainer}>
        <div className={styles.pills}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              id={`filter-${cat.toLowerCase()}`}
              className={`${styles.pill} ${active === cat ? styles.pillActive : ""}`}
              onClick={() => onChange(cat)}
              aria-pressed={active === cat}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
