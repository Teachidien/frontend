"use client";

import { useState } from "react";
import styles from "./page.module.css";

const INITIAL_VEHICLES = [
  { id: 1, nama: "Toyota Alphard", jenis: "Mobil", plat: "BA 1111 AA", tipe: "Luxury SUV", status: "Tersedia", harga: "Rp 1.500.000", kondisi: "Sangat Baik" },
  { id: 2, nama: "Honda CR-V", jenis: "Mobil", plat: "BA 2222 BB", tipe: "SUV", status: "Disewa", harga: "Rp 900.000", kondisi: "Baik" },
  { id: 3, nama: "Mercedes-Benz E300", jenis: "Mobil", plat: "B 3333 CC", tipe: "Premium Sedan", status: "Servis", harga: "Rp 3.100.000", kondisi: "Perbaikan AC" },
  { id: 4, nama: "Honda Beat", jenis: "Motor", plat: "BA 4444 DD", tipe: "Matic", status: "Tersedia", harga: "Rp 80.000", kondisi: "Sangat Baik" },
  { id: 5, nama: "Yamaha NMAX", jenis: "Motor", plat: "BA 5555 EE", tipe: "Matic", status: "Disewa", harga: "Rp 150.000", kondisi: "Baik" },
  { id: 6, nama: "Honda CRF150L", jenis: "Motor", plat: "BA 6666 FF", tipe: "Trail", status: "Tersedia", harga: "Rp 200.000", kondisi: "Sangat Baik" },
];

const STATUS_CLS: Record<string, string> = {
  Tersedia: "statusTersedia",
  Disewa: "statusDisewa",
  Servis: "statusServis",
};

export default function AdminArmadaPage() {
  const [activeTab, setActiveTab] = useState<"Semua" | "Mobil" | "Motor">("Semua");
  const [search, setSearch] = useState("");
  const [vehicles, setVehicles] = useState(INITIAL_VEHICLES);
  const [showAddModal, setShowAddModal] = useState(false);
  
  // Form State
  const [newNama, setNewNama] = useState("");
  const [newJenis, setNewJenis] = useState("Mobil");
  const [newPlat, setNewPlat] = useState("");
  const [newTipe, setNewTipe] = useState("");
  const [newHarga, setNewHarga] = useState("");
  const [newKondisi, setNewKondisi] = useState("Sangat Baik");

  const filteredVehicles = vehicles.filter((v) => {
    const matchesTab = activeTab === "Semua" || v.jenis === activeTab;
    const matchesSearch = v.nama.toLowerCase().includes(search.toLowerCase()) || 
                          v.plat.toLowerCase().includes(search.toLowerCase()) ||
                          v.tipe.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleAddVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNama || !newPlat || !newTipe || !newHarga) return;

    const newVehicle = {
      id: Date.now(),
      nama: newNama,
      jenis: newJenis,
      plat: newPlat,
      tipe: newTipe,
      status: "Tersedia",
      harga: `Rp ${Number(newHarga).toLocaleString("id-ID")}`,
      kondisi: newKondisi
    };

    setVehicles([newVehicle, ...vehicles]);
    setShowAddModal(false);

    // Reset Form
    setNewNama("");
    setNewJenis("Mobil");
    setNewPlat("");
    setNewTipe("");
    setNewHarga("");
    setNewKondisi("Sangat Baik");
  };

  const handleDelete = (id: number) => {
    if (confirm("Apakah Anda yakin ingin menghapus armada ini?")) {
      setVehicles(vehicles.filter((v) => v.id !== id));
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Manajemen Armada</h1>
          <p className={styles.pageSubtitle}>Kelola dan monitor unit kendaraan rental Anda</p>
        </div>
        <button
          className={styles.btnPrimary}
          onClick={() => setShowAddModal(true)}
          id="admin-armada-tambah"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Tambah Kendaraan Baru
        </button>
      </div>

      {/* Control Panel */}
      <div className={styles.controlPanel}>
        {/* Tabs */}
        <div className={styles.tabs}>
          {(["Semua", "Mobil", "Motor"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`${styles.tabBtn} ${activeTab === tab ? styles.tabBtnActive : ""}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className={styles.searchWrapper}>
          <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Cari armada (nama, plat, tipe)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />
        </div>
      </div>

      {/* Vehicles Grid/Table */}
      <div className={styles.tableCard}>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>NAMA UNIT</th>
                <th>JENIS</th>
                <th>PLAT NOMOR</th>
                <th>TIPE</th>
                <th>HARGA SEWA / HARI</th>
                <th>KONDISI</th>
                <th>STATUS</th>
                <th>AKSI</th>
              </tr>
            </thead>
            <tbody>
              {filteredVehicles.length > 0 ? (
                filteredVehicles.map((v) => (
                  <tr key={v.id}>
                    <td>
                      <div className={styles.unitCell}>
                        <div className={styles.unitAvatar}>
                          {v.jenis === "Mobil" ? "🚗" : "🏍️"}
                        </div>
                        <span className={styles.unitName}>{v.nama}</span>
                      </div>
                    </td>
                    <td>{v.jenis}</td>
                    <td className={styles.platNum}>{v.plat}</td>
                    <td>{v.tipe}</td>
                    <td className={styles.priceCell}>{v.harga}</td>
                    <td className={styles.condCell}>{v.kondisi}</td>
                    <td>
                      <span className={`${styles.statusChip} ${styles[STATUS_CLS[v.status]]}`}>
                        {v.status}
                      </span>
                    </td>
                    <td>
                      <div className={styles.actionCol}>
                        <button
                          className={styles.deleteBtn}
                          onClick={() => handleDelete(v.id)}
                          title="Hapus Kendaraan"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="15" height="15">
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            <line x1="10" y1="11" x2="10" y2="17" />
                            <line x1="14" y1="11" x2="14" y2="17" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className={styles.noData}>
                    Tidak ada data kendaraan ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Vehicle Modal */}
      {showAddModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>Tambah Kendaraan Baru</h2>
              <button className={styles.closeBtn} onClick={() => setShowAddModal(false)}>×</button>
            </div>
            
            <form onSubmit={handleAddVehicle} className={styles.modalForm}>
              <div className={styles.formRow}>
                <div className={styles.formField}>
                  <label className={styles.label}>Nama Unit</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Toyota Avanza"
                    value={newNama}
                    onChange={(e) => setNewNama(e.target.value)}
                    className={styles.input}
                  />
                </div>
                <div className={styles.formField}>
                  <label className={styles.label}>Jenis</label>
                  <select
                    value={newJenis}
                    onChange={(e) => setNewJenis(e.target.value)}
                    className={styles.select}
                  >
                    <option value="Mobil">Mobil</option>
                    <option value="Motor">Motor</option>
                  </select>
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formField}>
                  <label className={styles.label}>Plat Nomor</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: BA 1234 XY"
                    value={newPlat}
                    onChange={(e) => setNewPlat(e.target.value)}
                    className={styles.input}
                  />
                </div>
                <div className={styles.formField}>
                  <label className={styles.label}>Tipe / Kategori</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Matic, SUV, Sedan"
                    value={newTipe}
                    onChange={(e) => setNewTipe(e.target.value)}
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formField}>
                  <label className={styles.label}>Harga Sewa per Hari (Rupiah)</label>
                  <input
                    type="number"
                    required
                    placeholder="Contoh: 350000"
                    value={newHarga}
                    onChange={(e) => setNewHarga(e.target.value)}
                    className={styles.input}
                  />
                </div>
                <div className={styles.formField}>
                  <label className={styles.label}>Kondisi Kendaraan</label>
                  <input
                    type="text"
                    placeholder="Contoh: Sangat Baik"
                    value={newKondisi}
                    onChange={(e) => setNewKondisi(e.target.value)}
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.modalActions}>
                <button type="button" className={styles.btnCancel} onClick={() => setShowAddModal(false)}>
                  Batal
                </button>
                <button type="submit" className={styles.btnSubmit}>
                  Simpan Unit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
