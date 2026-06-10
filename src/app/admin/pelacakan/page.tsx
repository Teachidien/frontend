"use client";

import { useState } from "react";
import styles from "./page.module.css";

const TRACKING_VEHICLES = [
  { id: 1, nama: "Toyota Alphard", plat: "BA 1111 AA", jenis: "Mobil", driver: "Soni Syahputra (Sopir)", status: "Berjalan", speed: "60 km/jam", bahanBakar: "85%", lokasi: "Jl. Sudirman, Padang", koordinat: { x: 45, y: 35 }, update: "1 menit lalu" },
  { id: 2, nama: "Honda CR-V", plat: "BA 2222 BB", jenis: "Mobil", driver: "Lepas Kunci", status: "Parkir", speed: "0 km/jam", bahanBakar: "60%", lokasi: "Bandara Minangkabau", koordinat: { x: 75, y: 20 }, update: "5 menit lalu" },
  { id: 3, nama: "Yamaha NMAX", plat: "BA 5555 EE", jenis: "Motor", driver: "Lepas Kunci", status: "Berjalan", speed: "45 km/jam", bahanBakar: "90%", lokasi: "Jl. Khatib Sulaiman", koordinat: { x: 30, y: 55 }, update: "Baru saja" },
  { id: 4, nama: "Toyota Avanza", plat: "BA 9999 ZX", jenis: "Mobil", driver: "Hendra Wijaya (Sopir)", status: "Berjalan", speed: "50 km/jam", bahanBakar: "40%", lokasi: "Pasar Raya Padang", koordinat: { x: 50, y: 70 }, update: "3 menit lalu" },
];

export default function AdminPelacakanPage() {
  const [selectedId, setSelectedId] = useState(1);

  const activeVehicle = TRACKING_VEHICLES.find((v) => v.id === selectedId) || TRACKING_VEHICLES[0];

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Pelacakan Armada</h1>
          <p className={styles.pageSubtitle}>Pantau lokasi dan status operasional armada Anda secara real-time</p>
        </div>
        <div className={styles.liveIndicator}>
          <span className={styles.liveDot} />
          LIVE MONITORING
        </div>
      </div>

      <div className={styles.grid}>
        {/* Left: Vehicle List */}
        <div className={styles.listCol}>
          <h2 className={styles.sectionTitle}>Armada Aktif ({TRACKING_VEHICLES.length})</h2>
          
          <div className={styles.vehicleList}>
            {TRACKING_VEHICLES.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedId(v.id)}
                className={`${styles.vehicleCard} ${selectedId === v.id ? styles.vehicleCardActive : ""}`}
              >
                <div className={styles.cardTop}>
                  <div>
                    <h3 className={styles.vehicleName}>{v.nama}</h3>
                    <span className={styles.vehiclePlat}>{v.plat}</span>
                  </div>
                  <span className={`${styles.statusBadge} ${v.status === "Berjalan" ? styles.badgeMoving : styles.badgeParked}`}>
                    {v.status}
                  </span>
                </div>

                <div className={styles.cardDetails}>
                  <div className={styles.detailRow}>
                    <span>Sopir:</span>
                    <strong>{v.driver}</strong>
                  </div>
                  <div className={styles.detailRow}>
                    <span>Lokasi:</span>
                    <span className={styles.lokasiTxt}>{v.lokasi}</span>
                  </div>
                </div>

                <div className={styles.cardFooter}>
                  <span>⚡ BBM: {v.bahanBakar}</span>
                  <span>⏱️ {v.update}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Map View Container */}
        <div className={styles.mapCol}>
          <div className={styles.mapHeader}>
            <div className={styles.mapHeaderLeft}>
              <h2 className={styles.mapTitle}>Peta Pemantauan</h2>
              <p className={styles.mapSub}>Fokus: <strong>{activeVehicle.nama} ({activeVehicle.plat})</strong></p>
            </div>
            <div className={styles.mapStats}>
              <div className={styles.mapStat}>
                <span className={styles.mapStatLabel}>Kecepatan</span>
                <span className={styles.mapStatValue}>{activeVehicle.speed}</span>
              </div>
              <div className={styles.mapStat}>
                <span className={styles.mapStatLabel}>BBM</span>
                <span className={styles.mapStatValue}>{activeVehicle.bahanBakar}</span>
              </div>
            </div>
          </div>

          {/* Interactive stylized Map graphic */}
          <div className={styles.mapArea}>
            {/* Grid Lines for tech aesthetic */}
            <div className={styles.mapGridLines} />

            {/* Stylized Routes/Roads */}
            <svg className={styles.mapRoads} viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M 10 10 L 90 90 M 10 90 L 90 10 M 50 0 L 50 100 M 0 50 L 100 50" stroke="rgba(255,255,255,0.06)" strokeWidth="1" fill="none" />
              <path d="M 20 10 Q 50 30 80 10 T 50 90" stroke="rgba(26, 127, 110, 0.2)" strokeWidth="1.5" strokeDasharray="2 3" fill="none" />
            </svg>

            {/* Pins */}
            {TRACKING_VEHICLES.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedId(v.id)}
                className={`${styles.mapPin} ${selectedId === v.id ? styles.mapPinActive : ""}`}
                style={{ left: `${v.koordinat.x}%`, top: `${v.koordinat.y}%` }}
                title={`${v.nama} - ${v.lokasi}`}
              >
                <div className={styles.pinPulse} />
                <div className={styles.pinDot}>
                  {v.jenis === "Mobil" ? "🚗" : "🏍️"}
                </div>
                <div className={styles.pinLabel}>
                  <p className={styles.pinLabelName}>{v.nama}</p>
                  <p className={styles.pinLabelPlat}>{v.plat}</p>
                </div>
              </button>
            ))}

            {/* Watermark/Attribution */}
            <span className={styles.mapWatermark}>KOTA PADANG VIRTUAL GPS MONITOR</span>
          </div>

          <div className={styles.mapFooter}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
              <circle cx="12" cy="12" r="10" />
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
            </svg>
            <span>Koordinat Terkini: Lat -0.9143, Long 100.3585 (Akurasi GPS 98%)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
