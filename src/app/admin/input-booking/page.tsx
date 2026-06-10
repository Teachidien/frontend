"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./page.module.css";

const VEHICLES = [
  { id: "v1", nama: "Toyota Alphard (BA 1111 AA)", harga: 1500000, jenis: "Mobil" },
  { id: "v2", nama: "Honda CR-V (BA 2222 BB)", harga: 900000, jenis: "Mobil" },
  { id: "v3", nama: "Mercedes-Benz E300 (B 3333 CC)", harga: 3100000, jenis: "Mobil" },
  { id: "v4", nama: "Honda Beat (BA 4444 DD)", harga: 800000, jenis: "Motor" },
  { id: "v5", nama: "Yamaha NMAX (BA 5555 EE)", harga: 150000, jenis: "Motor" },
  { id: "v6", nama: "Honda CRF150L (BA 6666 FF)", harga: 200000, jenis: "Motor" },
];

export default function AdminInputBookingPage() {
  const router = useRouter();

  // Form State
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [selectedVehicleId, setSelectedVehicleId] = useState("v1");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  
  // Extra Services
  const [withDriver, setWithDriver] = useState(false);
  const [airportTransfer, setAirportTransfer] = useState(false);
  const [insurance, setInsurance] = useState(false);
  
  // Payment
  const [paymentMethod, setPaymentMethod] = useState("Transfer Bank");
  const [notes, setNotes] = useState("");

  // Durasi & Harga kalkulasi
  const rentalDays = useMemo(() => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = end.getTime() - start.getTime();
    if (diffTime < 0) return 0;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays || 1; // Minimal 1 hari
  }, [startDate, endDate]);

  const vehiclePricePerDay = useMemo(() => {
    const v = VEHICLES.find((x) => x.id === selectedVehicleId);
    return v ? v.harga : 0;
  }, [selectedVehicleId]);

  const pricingDetails = useMemo(() => {
    const base = vehiclePricePerDay * rentalDays;
    const driverFee = withDriver ? 350000 * rentalDays : 0;
    const airportFee = airportTransfer ? 150000 : 0;
    const insuranceFee = insurance ? 50000 * rentalDays : 0;
    const total = base + driverFee + airportFee + insuranceFee;

    return {
      base,
      driverFee,
      airportFee,
      insuranceFee,
      total,
    };
  }, [vehiclePricePerDay, rentalDays, withDriver, airportTransfer, insurance]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !startDate || !endDate) {
      alert("Harap isi nama pelanggan dan periode sewa!");
      return;
    }

    alert(`Booking berhasil dibuat untuk ${customerName} dengan total ${styles.formatAmount ? pricingDetails.total : "Rp " + pricingDetails.total.toLocaleString("id-ID")}`);
    router.push("/admin/booking");
  };

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Input Booking Baru</h1>
          <p className={styles.pageSubtitle}>Buat dan jadwalkan pesanan rental untuk pelanggan secara manual</p>
        </div>
        <Link href="/admin/booking" className={styles.btnSecondary} id="admin-booking-back">
          Kembali ke Daftar
        </Link>
      </div>

      <form onSubmit={handleSubmit} className={styles.formGrid}>
        {/* Left Form Fields */}
        <div className={styles.formCol}>
          {/* Section: Pelanggan */}
          <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>Data Pelanggan</h2>
            
            <div className={styles.field}>
              <label className={styles.label} htmlFor="cust-name">Nama Lengkap</label>
              <input
                id="cust-name"
                type="text"
                required
                placeholder="Masukkan nama lengkap pelanggan"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className={styles.input}
              />
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="cust-email">Email</label>
                <input
                  id="cust-email"
                  type="email"
                  placeholder="nama@email.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className={styles.input}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="cust-phone">No. WhatsApp</label>
                <input
                  id="cust-phone"
                  type="tel"
                  placeholder="Contoh: 0812345678"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className={styles.input}
                />
              </div>
            </div>
          </div>

          {/* Section: Kendaraan & Sewa */}
          <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>Detail Rental</h2>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="rent-vehicle">Kendaraan</label>
              <select
                id="rent-vehicle"
                value={selectedVehicleId}
                onChange={(e) => setSelectedVehicleId(e.target.value)}
                className={styles.select}
              >
                {VEHICLES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.nama} – Rp {v.harga.toLocaleString("id-ID")}/hari
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="rent-start">Tanggal Mulai</label>
                <input
                  id="rent-start"
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className={styles.input}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="rent-end">Tanggal Selesai</label>
                <input
                  id="rent-end"
                  type="date"
                  required
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className={styles.input}
                />
              </div>
            </div>

            {/* Extra Services Checkboxes */}
            <div className={styles.extraServices}>
              <p className={styles.extraTitle}>Layanan Tambahan</p>
              
              <label className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  checked={withDriver}
                  onChange={(e) => setWithDriver(e.target.checked)}
                  className={styles.checkbox}
                />
                <span className={styles.checkboxLabel}>
                  Jasa Sopir Profesional <span className={styles.feeHighlight}>(+Rp 350.000/hari)</span>
                </span>
              </label>

              <label className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  checked={airportTransfer}
                  onChange={(e) => setAirportTransfer(e.target.checked)}
                  className={styles.checkbox}
                />
                <span className={styles.checkboxLabel}>
                  Antar Jemput Bandara <span className={styles.feeHighlight}>(+Rp 150.000 Flat)</span>
                </span>
              </label>

              <label className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  checked={insurance}
                  onChange={(e) => setInsurance(e.target.checked)}
                  className={styles.checkbox}
                />
                <span className={styles.checkboxLabel}>
                  Asuransi Perjalanan Ekstra <span className={styles.feeHighlight}>(+Rp 50.000/hari)</span>
                </span>
              </label>
            </div>
          </div>

          {/* Section: Pembayaran & Catatan */}
          <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>Pembayaran & Catatan</h2>
            
            <div className={styles.field}>
              <label className={styles.label} htmlFor="rent-payment">Metode Pembayaran</label>
              <select
                id="rent-payment"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className={styles.select}
              >
                <option value="Transfer Bank">Transfer Bank</option>
                <option value="QRIS">QRIS</option>
                <option value="Cash / Tunai">Cash / Tunai</option>
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="rent-notes">Catatan Khusus</label>
              <textarea
                id="rent-notes"
                placeholder="Tambahkan catatan khusus, permintaan tambahan, dll."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className={styles.textarea}
                rows={3}
              />
            </div>
          </div>
        </div>

        {/* Right Pricing Summary Sidebar */}
        <div className={styles.summaryCol}>
          <div className={styles.summaryCard}>
            <h2 className={styles.summaryTitle}>Ringkasan Biaya</h2>
            <div className={styles.summaryDivider} />

            <div className={styles.summaryRow}>
              <span>Durasi Sewa</span>
              <span className={styles.summaryValueHighlight}>{rentalDays} Hari</span>
            </div>

            <div className={styles.summaryRow}>
              <span>Tarif Kendaraan</span>
              <span>Rp {vehiclePricePerDay.toLocaleString("id-ID")}/hari</span>
            </div>

            <div className={styles.summaryDivider} />

            {/* Pricing details */}
            <div className={styles.priceBreakdown}>
              <div className={styles.breakdownRow}>
                <span>Biaya Sewa Pokok</span>
                <span>Rp {pricingDetails.base.toLocaleString("id-ID")}</span>
              </div>
              {withDriver && (
                <div className={styles.breakdownRow}>
                  <span>Jasa Sopir ({rentalDays} hari)</span>
                  <span>Rp {pricingDetails.driverFee.toLocaleString("id-ID")}</span>
                </div>
              )}
              {airportTransfer && (
                <div className={styles.breakdownRow}>
                  <span>Antar-Jemput Bandara</span>
                  <span>Rp {pricingDetails.airportFee.toLocaleString("id-ID")}</span>
                </div>
              )}
              {insurance && (
                <div className={styles.breakdownRow}>
                  <span>Asuransi ({rentalDays} hari)</span>
                  <span>Rp {pricingDetails.insuranceFee.toLocaleString("id-ID")}</span>
                </div>
              )}
            </div>

            <div className={styles.summaryDivider} />

            <div className={`${styles.summaryRow} ${styles.totalRow}`}>
              <span>Total Tagihan</span>
              <span className={styles.totalValue}>Rp {pricingDetails.total.toLocaleString("id-ID")}</span>
            </div>

            <div className={styles.summaryActions}>
              <button type="submit" className={styles.btnSubmit} id="admin-submit-booking">
                Simpan Booking
              </button>
              <Link href="/admin/booking" className={styles.btnCancel}>
                Batal
              </Link>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
