import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* Tautan Cepat */}
        <div>
          <p className={styles.colTitle}>Tautan Cepat</p>
          <ul className={styles.colLinks}>
            <li><a href="/katalog-mobil" className={styles.colLink}>Katalog Mobil</a></li>
            <li><a href="/katalog-motor" className={styles.colLink}>Katalog Motor</a></li>
            <li><a href="/layanan-lain" className={styles.colLink}>Layanan Lain</a></li>
            <li><a href="/kontak" className={styles.colLink}>Hubungi Kami</a></li>
          </ul>
        </div>

        {/* Kategori */}
        <div>
          <p className={styles.colTitle}>Kategori</p>
          <ul className={styles.colLinks}>
            <li><a href="#" className={styles.colLink}>MPV</a></li>
            <li><a href="#" className={styles.colLink}>SUV</a></li>
            <li><a href="#" className={styles.colLink}>Luxury</a></li>
            <li><a href="#" className={styles.colLink}>Ekonomi</a></li>
          </ul>
        </div>

        {/* Metode Pembayaran */}
        <div>
          <p className={styles.colTitle}>Metode Pembayaran</p>
          <ul className={styles.colLinks}>
            <li><span className={styles.colLink}>Transfer Bank</span></li>
            <li><span className={styles.colLink}>QRIS</span></li>
            <li><span className={styles.colLink}>GoPay / OVO</span></li>
            <li><span className={styles.colLink}>Kartu Kredit</span></li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        © 2026 Bos Auto Rental. Semua hak dilindungi.
      </div>
    </footer>
  );
}
