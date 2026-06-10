"use client";

import Link from "next/link";
import styles from "./BottomNav.module.css";

interface BottomNavProps {
  active?: "katalog" | "layanan" | "whatsapp" | "kontak" | "home";
}

export default function BottomNav({ active }: BottomNavProps) {
  return (
    <nav className={styles.bottomNav} aria-label="Navigasi Bawah">
      <div className={styles.navItems}>
        {/* Katalog */}
        <Link
          href="/katalog-mobil"
          className={`${styles.navItem} ${active === "katalog" ? styles.navItemActive : ""}`}
          aria-label="Katalog"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
          </svg>
          Katalog
        </Link>

        {/* Layanan */}
        <Link
          href="/layanan-lain"
          className={`${styles.navItem} ${active === "layanan" ? styles.navItemActive : ""}`}
          aria-label="Layanan"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14" />
          </svg>
          Layanan
        </Link>

        {/* WhatsApp */}
        <a
          href="https://wa.me/6281234567890"
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.navItem} ${active === "whatsapp" ? styles.navItemActive : ""}`}
          aria-label="WhatsApp"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          WhatsApp
        </a>

        {/* Kontak */}
        <Link
          href="/kontak"
          className={`${styles.navItem} ${active === "kontak" ? styles.navItemActive : ""}`}
          aria-label="Kontak"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.59a16 16 0 0 0 5.5 5.5l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16.92z" />
          </svg>
          Kontak
        </Link>
      </div>
    </nav>
  );
}
