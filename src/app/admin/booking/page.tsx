import Link from "next/link";
import styles from "./page.module.css";

const STATS = [
  { label: "Total Booking", value: "1,284", trend: "+12%", trendUp: true, icon: "📋" },
  { label: "Pending", value: "24", trend: "4 Baru", trendUp: true, icon: "⏳" },
  { label: "Confirmed", value: "856", trend: "", trendUp: true, icon: "✅" },
  { label: "Revenue (Bln Ini)", value: "Rp 124M", trend: "", trendUp: true, icon: "💰" },
];

const BOOKINGS = [
  { id: "#BK-2024-001", name: "Adit Surya", email: "adit@email.com", initials: "AS", kendaraan: "Toyota Alphard", tipe: "Luxury SUV", mulai: "12 Jun", selesai: "15 Jun 2024", status: "Confirmed", total: "Rp 4.500.000" },
  { id: "#BK-2024-002", name: "Rina Melati", email: "rina@email.com", initials: "RM", kendaraan: "Honda CR-V", tipe: "Executive SUV", mulai: "14 Jun", selesai: "16 Jun 2024", status: "Pending", total: "Rp 1.800.000" },
  { id: "#BK-2024-003", name: "Budi Kusuma", email: "budi@email.com", initials: "BK", kendaraan: "Mercedes-Benz E300", tipe: "Premium Sedan", mulai: "10 Jun", selesai: "12 Jun 2024", status: "Completed", total: "Rp 6.200.000" },
  { id: "#BK-2024-004", name: "Deni Wahyudi", email: "deni@email.com", initials: "DW", kendaraan: "Daihatsu Xenia", tipe: "Economy MPV", mulai: "01 Jun", selesai: "02 Jun 2024", status: "Cancelled", total: "Rp 450.000" },
];

const STATUS_CLS: Record<string, string> = {
  Confirmed: "statusConfirmed",
  Pending: "statusPending",
  Completed: "statusCompleted",
  Cancelled: "statusCancelled",
};

const INITIALS_COLORS: Record<string, string> = {
  AS: "#3b82f6", RM: "#8b5cf6", BK: "#f59e0b", DW: "#ec4899",
};

export default function AdminBookingPage() {
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Daftar Booking</h1>
        <Link href="/admin/input-booking" className={styles.btnPrimary} id="admin-input-booking">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Input Booking Baru
        </Link>
      </div>

      {/* Stats */}
      <div className={styles.statsGrid}>
        {STATS.map((s) => (
          <div key={s.label} className={styles.statCard}>
            <div className={styles.statTop}>
              <div className={styles.statIcon}>{s.icon}</div>
              {s.trend && (
                <span className={`${styles.statTrend} ${s.trendUp ? styles.trendUp : styles.trendDown}`}>
                  {s.trend}
                </span>
              )}
            </div>
            <p className={styles.statLabel}>{s.label}</p>
            <p className={styles.statValue}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Table Section */}
      <div className={styles.tableCard}>
        <div className={styles.tableHeader}>
          <div>
            <h2 className={styles.tableTitle}>Semua Booking</h2>
            <p className={styles.tableSubtitle}>Kelola seluruh riwayat pemesanan pelanggan</p>
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>BOOKING ID</th>
                <th>PELANGGAN</th>
                <th>KENDARAAN</th>
                <th>PERIODE SEWA</th>
                <th>STATUS</th>
                <th>TOTAL HARGA</th>
                <th>AKSI</th>
              </tr>
            </thead>
            <tbody>
              {BOOKINGS.map((b) => (
                <tr key={b.id}>
                  <td className={styles.bookingId}>{b.id}</td>
                  <td>
                    <div className={styles.customerCell}>
                      <div
                        className={styles.avatar}
                        style={{ background: INITIALS_COLORS[b.initials] || "#6b7280" }}
                      >
                        {b.initials}
                      </div>
                      <div>
                        <p className={styles.customerName}>{b.name}</p>
                        <p className={styles.customerEmail}>{b.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <p className={styles.vehicleName}>{b.kendaraan}</p>
                    <p className={styles.vehicleType}>{b.tipe}</p>
                  </td>
                  <td>
                    <div className={styles.periodCell}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                      {b.mulai} – {b.selesai}
                    </div>
                  </td>
                  <td>
                    <span className={`${styles.statusChip} ${styles[STATUS_CLS[b.status]]}`}>
                      {b.status}
                    </span>
                  </td>
                  <td className={styles.totalCell}>{b.total}</td>
                  <td>
                    <button className={styles.actionBtn} aria-label="More actions">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                        <circle cx="12" cy="5" r="1.5" />
                        <circle cx="12" cy="12" r="1.5" />
                        <circle cx="12" cy="19" r="1.5" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className={styles.pagination}>
          <span className={styles.paginationInfo}>Menampilkan 1-10 dari 1.284 booking</span>
          <div className={styles.paginationBtns}>
            <button className={styles.pageBtn} disabled>‹</button>
            <button className={`${styles.pageBtn} ${styles.pageBtnActive}`}>1</button>
            <button className={styles.pageBtn}>2</button>
            <button className={styles.pageBtn}>3</button>
            <button className={styles.pageBtn}>›</button>
          </div>
        </div>
      </div>
    </div>
  );
}
