"use client";

import { useState } from "react";
import styles from "./page.module.css";

const TRANSACTIONS = [
  { id: 1, tanggal: "08 Jun 2026", deskripsi: "Rental Toyota Alphard #BK-2026-042", kategori: "Rental Mobil", tipe: "Pemasukan", jumlah: 4500000 },
  { id: 2, tanggal: "07 Jun 2026", deskripsi: "Ganti Oli & Servis Yamaha NMAX", kategori: "Pemeliharaan", tipe: "Pengeluaran", jumlah: 250000 },
  { id: 3, tanggal: "06 Jun 2026", deskripsi: "Rental Yamaha NMAX #BK-2026-041", kategori: "Rental Motor", tipe: "Pemasukan", jumlah: 450000 },
  { id: 4, tanggal: "05 Jun 2026", deskripsi: "Gaji Sopir Harian (Adit Surya)", kategori: "Operasional", tipe: "Pengeluaran", jumlah: 350000 },
  { id: 5, tanggal: "03 Jun 2026", deskripsi: "Rental Honda CR-V #BK-2026-040", kategori: "Rental Mobil", tipe: "Pemasukan", jumlah: 1800000 },
  { id: 6, tanggal: "02 Jun 2026", deskripsi: "Beli Sabun Cuci & Wax Mobil", kategori: "Perlengkapan", tipe: "Pengeluaran", jumlah: 120000 },
  { id: 7, tanggal: "01 Jun 2026", deskripsi: "Sewa Kantor Bulanan (Khatib Sulaiman)", kategori: "Sewa Tempat", tipe: "Pengeluaran", jumlah: 5000000 },
];

const CHART_DATA = [
  { bln: "Jan", pemasukan: 45, pengeluaran: 18 },
  { bln: "Feb", pemasukan: 52, pengeluaran: 22 },
  { bln: "Mar", pemasukan: 68, pengeluaran: 25 },
  { bln: "Apr", pemasukan: 74, pengeluaran: 30 },
  { bln: "Mei", pemasukan: 95, pengeluaran: 35 },
  { bln: "Jun", pemasukan: 124, pengeluaran: 48 },
];

export default function AdminPembukuanPage() {
  const [filter, setFilter] = useState<"Semua" | "Pemasukan" | "Pengeluaran">("Semua");
  const [selectedMonth, setSelectedMonth] = useState("Juni 2026");

  const filteredTransactions = TRANSACTIONS.filter((t) => {
    if (filter === "Semua") return true;
    return t.tipe === filter;
  });

  const handleExport = () => {
    alert("Laporan keuangan berhasil diexport ke format PDF!");
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Pembukuan Keuangan</h1>
          <p className={styles.pageSubtitle}>Laporan laba rugi, arus kas, dan analisis keuangan bulanan</p>
        </div>
        <div className={styles.headerActions}>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className={styles.monthSelect}
          >
            <option value="Juni 2026">Juni 2026</option>
            <option value="Mei 2026">Mei 2026</option>
            <option value="April 2026">April 2026</option>
          </select>
          <button onClick={handleExport} className={styles.btnPrimary} id="admin-pembukuan-export">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="15" height="15">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Unduh Laporan
          </button>
        </div>
      </div>

      {/* Financial Overview Cards */}
      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} ${styles.pemasukanCard}`}>
          <p className={styles.statLabel}>Total Pemasukan</p>
          <p className={styles.statValue}>Rp 124.250.000</p>
          <span className={styles.trendLabel}>📈 +15% dari bulan lalu</span>
        </div>
        <div className={`${styles.statCard} ${styles.pengeluaranCard}`}>
          <p className={styles.statLabel}>Total Pengeluaran</p>
          <p className={styles.statValue}>Rp 48.120.000</p>
          <span className={styles.trendLabel}>📉 -5% hemat dari target</span>
        </div>
        <div className={`${styles.statCard} ${styles.labaCard}`}>
          <p className={styles.statLabel}>Laba Bersih</p>
          <p className={styles.statValue}>Rp 76.130.000</p>
          <span className={styles.trendLabel}>🔥 Margin Laba Bersih 61.2%</span>
        </div>
      </div>

      {/* Chart Section & Trends */}
      <div className={styles.chartCard}>
        <div className={styles.chartHeader}>
          <h2 className={styles.chartTitle}>Grafik Tren Keuangan (Semester I)</h2>
          <div className={styles.chartLegend}>
            <div className={styles.legendItem}>
              <span className={`${styles.legendDot} ${styles.legendPemasukan}`} />
              <span>Pemasukan (Juta)</span>
            </div>
            <div className={styles.legendItem}>
              <span className={`${styles.legendDot} ${styles.legendPengeluaran}`} />
              <span>Pengeluaran (Juta)</span>
            </div>
          </div>
        </div>

        {/* Clean SVG Trend Chart */}
        <div className={styles.chartContainer}>
          <svg className={styles.chartSvg} viewBox="0 0 600 240" preserveAspectRatio="none">
            {/* Grid Lines */}
            <line x1="50" y1="40" x2="570" y2="40" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="50" y1="90" x2="570" y2="90" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="50" y1="140" x2="570" y2="140" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="50" y1="190" x2="570" y2="190" stroke="#e2e8f0" strokeWidth="1.5" />

            {/* Pemasukan Trend Line */}
            <path
              d="M 50 190 L 150 150 L 250 120 L 350 110 L 450 78 L 550 40"
              fill="none"
              stroke="#1a7f6e"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Dots for Pemasukan */}
            <circle cx="50" cy="190" r="5" fill="#1a7f6e" stroke="#fff" strokeWidth="1.5" />
            <circle cx="150" cy="150" r="5" fill="#1a7f6e" stroke="#fff" strokeWidth="1.5" />
            <circle cx="250" cy="120" r="5" fill="#1a7f6e" stroke="#fff" strokeWidth="1.5" />
            <circle cx="350" cy="110" r="5" fill="#1a7f6e" stroke="#fff" strokeWidth="1.5" />
            <circle cx="450" cy="78" r="5" fill="#1a7f6e" stroke="#fff" strokeWidth="1.5" />
            <circle cx="550" cy="40" r="5" fill="#1a7f6e" stroke="#fff" strokeWidth="1.5" />

            {/* Pengeluaran Trend Line */}
            <path
              d="M 50 190 L 150 180 L 250 178 L 350 170 L 450 162 L 550 148"
              fill="none"
              stroke="#f43f5e"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Dots for Pengeluaran */}
            <circle cx="50" cy="190" r="5" fill="#f43f5e" stroke="#fff" strokeWidth="1.5" />
            <circle cx="150" cy="180" r="5" fill="#f43f5e" stroke="#fff" strokeWidth="1.5" />
            <circle cx="250" cy="178" r="5" fill="#f43f5e" stroke="#fff" strokeWidth="1.5" />
            <circle cx="350" cy="170" r="5" fill="#f43f5e" stroke="#fff" strokeWidth="1.5" />
            <circle cx="450" cy="162" r="5" fill="#f43f5e" stroke="#fff" strokeWidth="1.5" />
            <circle cx="550" cy="148" r="5" fill="#f43f5e" stroke="#fff" strokeWidth="1.5" />
          </svg>
          {/* Chart Labels */}
          <div className={styles.chartLabels}>
            {CHART_DATA.map((d, index) => (
              <span key={d.bln} style={{ left: `${50 + index * 100}px` }} className={styles.chartLabel}>
                {d.bln}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Transaction Details */}
      <div className={styles.tableCard}>
        <div className={styles.tableHeader}>
          <div>
            <h2 className={styles.tableTitle}>Riwayat Transaksi</h2>
            <p className={styles.tableSubtitle}>Semua arus masuk dan keluar dana operasional</p>
          </div>
          <div className={styles.tabs}>
            {(["Semua", "Pemasukan", "Pengeluaran"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`${styles.tabBtn} ${filter === tab ? styles.tabBtnActive : ""}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>TANGGAL</th>
                <th>DESKRIPSI</th>
                <th>KATEGORI</th>
                <th>TIPE</th>
                <th className={styles.numCol}>JUMLAH</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((t) => (
                <tr key={t.id}>
                  <td className={styles.dateCol}>{t.tanggal}</td>
                  <td className={styles.descCol}>{t.deskripsi}</td>
                  <td>{t.kategori}</td>
                  <td>
                    <span className={`${styles.typeChip} ${t.tipe === "Pemasukan" ? styles.typeIn : styles.typeOut}`}>
                      {t.tipe}
                    </span>
                  </td>
                  <td className={`${styles.amountCol} ${t.tipe === "Pemasukan" ? styles.amountIn : styles.amountOut}`}>
                    {t.tipe === "Pemasukan" ? "+" : "-"} Rp {t.jumlah.toLocaleString("id-ID")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
