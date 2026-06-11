"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "./Navbar.module.css";

interface NavbarProps {
  activeLink?: "katalog-mobil" | "katalog-motor" | "layanan-lain" | "home";
}

export default function Navbar({ activeLink }: NavbarProps) {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navInner}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <Image
            src="/BosAutoRent.png"
            alt="BosAutoRent Logo"
            width={500}
            height={300}
            className={styles.logoImage}
            priority
          />
        </Link>

        {/* Desktop Navigation Links */}
        <ul className={styles.navLinks}>
          <li>
            <Link
              href="/katalog-mobil"
              className={`${styles.navLink} ${activeLink === "katalog-mobil" ? styles.navLinkActive : ""}`}
            >
              Katalog Mobil
            </Link>
          </li>
          <li>
            <Link
              href="/katalog-motor"
              className={`${styles.navLink} ${activeLink === "katalog-motor" ? styles.navLinkActive : ""}`}
            >
              Katalog Motor
            </Link>
          </li>
          <li>
            <Link
              href="/layanan-lain"
              className={`${styles.navLink} ${activeLink === "layanan-lain" ? styles.navLinkActive : ""}`}
            >
              Layanan Lain
            </Link>
          </li>
        </ul>

        {/* Desktop Right Actions */}
        <div className={styles.navActions}>
          <Link href="/kontak" className={styles.contactLink}>
            Hubungi Kami
          </Link>
          <Link href="/login" className={styles.loginBtn}>
            Masuk
          </Link>
        </div>

        {/* Mobile Icons */}
        <div className={styles.mobileIcons}>
          <button className={styles.iconBtn} aria-label="Cari">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
          <button className={styles.iconBtn} aria-label="Notifikasi">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
