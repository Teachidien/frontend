"use client";

import Link from "next/link";
import styles from "./page.module.css";

const QUICK_STATS = [
  { label: "Total Booking", value: "1,284", icon: "📋", change: "+12% minggu ini", link: "/admin/booking" },
  { label: "Armada Aktif", value: "32/38 Unit", icon: "🚗", change: "6 Sedang Servis", link: "/admin/armada" },
  { label: "Pendapatan Bulan Ini", value: "Rp 124,25 Juta", icon: "💰", change: "Target Rp 150 Juta", link: "/admin/pembukuan" },
  { label: "Kendaraan Terlacak", value: "4 Unit Berjalan", icon: "📍", change: "GPS Normal", link: "/admin/pelacakan" },
];

const RECENT_BOOKINGS = [
  { id: "#BK-2026-042", name: "Adit Surya", kendaraan: "Toyota Alphard", mulai: "12 Jun", selesai: "15 Jun 2026", status: "Confirmed", total: "Rp 4.500.000" },
  { id: "#BK-2026-041", name: "Rina Melati", kendaraan: "Honda CR-V", mulai: "14 Jun", selesai: "16 Jun 2026", status: "Pending", total: "Rp 1.800.000" },
  { id: "#BK-2026-040", name: "Budi Kusuma", kendaraan: "Yamaha NMAX", mulai: "10 Jun", selesai: "12 Jun 2026", status: "Completed", total: "Rp 300.000" },
];

const STATUS_CLS: Record<string, string> = {
  Confirmed: "statusConfirmed",
  Pending: "statusPending",
  Completed: "statusCompleted",
};

export default function AdminDashboardPage() {
  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Dashboard Admin</h1>
          <p className={styles.pageSubtitle}>Selamat datang kembali, Admin Utama. Berikut ringkasan operasional Bos Auto Rental hari ini.</p>
        </div>
        <Link href="/admin/input-booking" className={styles.btnPrimary} id="admin-dashboard-input">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Input Booking Baru
        </Link>
      </div>

      {/* Stats Grid */}
      <div className={styles.statsGrid}>
        {QUICK_STATS.map((stat) => (
          <Link href={stat.link} key={stat.label} className={styles.statCard}>
            <div className={styles.statTop}>
              <span className={styles.statIcon}>{stat.icon}</span>
              <span className={styles.statArrow}>→</span>
            </div>
            <p className={styles.statLabel}>{stat.label}</p>
            <p className={styles.statValue}>{stat.value}</p>
            <p className={styles.statChange}>{stat.change}</p>
          </Link>
        ))}
      </div>

      {/* Main Section */}
      <div className={styles.dashboardGrid}>
        {/* Left: Recent Bookings */}
        <div className={styles.tableCard}>
          <div className={styles.cardHeader}>
            <div>
              <h2 className={styles.cardTitle}>Booking Terbaru</h2>
              <p className={styles.cardSubtitle}>Aktifitas pesanan sewa pelanggan terkini</p>
            </div>
            <Link href="/admin/booking" className={styles.viewAllBtn}>
              Lihat Semua
            </Link>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>ID BOOKING</th>
                  <th>NAMA</th>
                  <th>KENDARAAN</th>
                  <th>DURASI SEWA</th>
                  <th>STATUS</th>
                  <th>TOTAL</th>
                </tr>
              </thead>
              <tbody>
                {RECENT_BOOKINGS.map((b) => (
                  <tr key={b.id}>
                    <td className={styles.bookingId}>{b.id}</td>
                    <td className={styles.custName}>{b.name}</td>
                    <td>{b.kendaraan}</td>
                    <td className={styles.durationCol}>{b.mulai} – {b.selesai}</td>
                    <td>
                      <span className={`${styles.statusChip} ${styles[STATUS_CLS[b.status]]}`}>
                        {b.status}
                      </span>
                    </td>
                    <td className={styles.totalCol}>{b.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Quick Settings/Info */}
        <div className={styles.infoCol}>
          <div className={styles.actionCard}>
            <h3 className={styles.actionCardTitle}>Pintasan Sistem</h3>
            <p className={styles.actionCardDesc}>Akses cepat untuk manajemen operasional harian.</p>
            
            <div className={styles.actionList}>
              <Link href="/admin/armada" className={styles.actionItem}>
                <span>🚗 Periksa Kondisi Armada</span>
                <span className={styles.actionItemArrow}>›</span>
              </Link>
              <Link href="/admin/pelacakan" className={styles.actionItem}>
                <span>📍 Lacak Posisi Mobil Aktif</span>
                <span className={styles.actionItemArrow}>›</span>
              </Link>
              <Link href="/admin/pembukuan" className={styles.actionItem}>
                <span>💰 Buat Laporan Keuangan Juni</span>
                <span className={styles.actionItemArrow}>›</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
