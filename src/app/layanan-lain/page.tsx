import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import FAB from "@/components/FAB/FAB";
import BottomNav from "@/components/BottomNav/BottomNav";
import styles from "./page.module.css";

export const metadata = {
  title: "Layanan Lain – Bos Auto Rental",
  description: "Layanan eksklusif perawatan dan keamanan kendaraan: inap mobil, pencucian, full detailing, dan lainnya.",
};

export default function LayananLainPage() {
  return (
    <div className={styles.container}>
      <Navbar activeLink="layanan-lain" />

      <main>
        {/* Hero Banner */}
        <section className={styles.heroBanner}>
          <div className={styles.heroBannerOverlay} />
          <div className={styles.heroBannerContent}>
            <span className={styles.heroBadge}>Professional Care</span>
            <h1 className={styles.heroTitle}>
              Solusi Perawatan &amp;<br />Keamanan Kendaraan
            </h1>
            <p className={styles.heroDesc}>
              Layanan eksklusif untuk menjaga performa dan keamanan aset berharga Anda selama perjalanan atau kesibukan Anda.
            </p>
          </div>
        </section>

        {/* Layanan Inap Mobil */}
        <section className={styles.section}>
          <div className={styles.sectionInner}>
            <div className={styles.inapContent}>
              <h2 className={styles.sectionTitle}>Layanan Inap Mobil</h2>
              <p className={styles.sectionDesc}>
                Percayakan kendaraan Anda di fasilitas penyimpanan kami yang aman dan terkontrol. Ideal bagi Anda yang ingin bepergian ke luar kota tanpa rasa khawatir akan keamanan mobil di rumah.
              </p>

              <div className={styles.inapFeatures}>
                <div className={styles.inapFeature}>
                  <div className={styles.inapFeatureIcon}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </div>
                  <div>
                    <p className={styles.inapFeatureTitle}>Keamanan 24 Jam</p>
                    <p className={styles.inapFeatureDesc}>CCTV dan petugas standby.</p>
                  </div>
                </div>
                <div className={styles.inapFeature}>
                  <div className={styles.inapFeatureIcon}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                      <path d="M12 22V12M12 12C12 12 7 9 7 5a5 5 0 0 1 10 0c0 4-5 7-5 7z" />
                    </svg>
                  </div>
                  <div>
                    <p className={styles.inapFeatureTitle}>Cuci Gratis</p>
                    <p className={styles.inapFeatureDesc}>Mobil bersih saat diambil.</p>
                  </div>
                </div>
                <div className={styles.inapFeature}>
                  <div className={styles.inapFeatureIcon}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                      <rect x="2" y="7" width="20" height="14" rx="2" />
                      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                    </svg>
                  </div>
                  <div>
                    <p className={styles.inapFeatureTitle}>Indoor Parking</p>
                    <p className={styles.inapFeatureDesc}>Terlindung dari panas &amp; hujan.</p>
                  </div>
                </div>
                <div className={styles.inapFeature}>
                  <div className={styles.inapFeatureIcon}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                      <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                      <path d="M1.42 9a16 16 0 0 1 21.16 0" />
                      <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                      <line x1="12" y1="20" x2="12.01" y2="20" />
                    </svg>
                  </div>
                  <div>
                    <p className={styles.inapFeatureTitle}>Battery Maintenance</p>
                    <p className={styles.inapFeatureDesc}>Pengecekan aki berkala.</p>
                  </div>
                </div>
              </div>

              <div className={styles.inapPriceBar}>
                <div>
                  <p className={styles.inapPriceLabel}>Tarif Per Malam</p>
                  <p className={styles.inapPrice}>Rp 50.000 <span>/malam</span></p>
                </div>
                <button className={styles.btnBooking} id="btn-booking-inap">Booking Inap</button>
              </div>
            </div>

            <div className={styles.inapImg}>
              <div className={styles.inapImgBg} />
              <span className={styles.inapImgBadge}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                Tersedia
              </span>
            </div>
          </div>
        </section>

        {/* Pencucian */}
        <section className={styles.cuciSection}>
          <div className={styles.cuciInner}>
            <h2 className={styles.cuciTitle}>Layanan Pencucian Kendaraan</h2>
            <p className={styles.cuciDesc}>
              Gunakan teknologi cuci terkini dan bahan pembersih premium untuk menjaga kilau kendaraan kesayangan Anda.
            </p>
            <div className={styles.cuciGrid}>
              <div className={styles.cuciCard}>
                <div className={styles.cuciIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="26" height="26">
                    <path d="M12 2a10 10 0 0 1 0 20" />
                    <path d="M12 2a10 10 0 0 0 0 20" />
                    <path d="M2 12h20" />
                  </svg>
                </div>
                <h3 className={styles.cuciCardTitle}>Cuci Body</h3>
                <p className={styles.cuciCardDesc}>Pembersihan eksterior mendalam menggunakan sampo pH seimbang dan pengeringan microfiber.</p>
                <p className={styles.cuciCardFrom}>Mulai dari</p>
                <p className={styles.cuciCardPrice}>Rp 45.000</p>
              </div>

              <div className={`${styles.cuciCard} ${styles.cuciCardFeatured}`}>
                <div className={`${styles.cuciIcon} ${styles.cuciIconFeatured}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="26" height="26">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                </div>
                <h3 className={styles.cuciCardTitle}>Cuci Interior</h3>
                <p className={styles.cuciCardDesc}>Vacuum menyeluruh, pembersihan dashboard, jok, dan penghilang bau tak sedap di kabin.</p>
                <p className={styles.cuciCardFrom}>Mulai dari</p>
                <p className={styles.cuciCardPrice}>Rp 75.000</p>
              </div>

              <div className={styles.cuciCard}>
                <div className={styles.cuciIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="26" height="26">
                    <polyline points="23 4 23 10 17 10" />
                    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                  </svg>
                </div>
                <h3 className={styles.cuciCardTitle}>Full Detailing</h3>
                <p className={styles.cuciCardDesc}>Restorasi cat, poles 3 tahap, dan perlindungan wax premium untuk hasil maksimal seperti baru.</p>
                <p className={styles.cuciCardFrom}>Mulai dari</p>
                <p className={styles.cuciCardPrice}>Rp 350.000</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <div>
              <h2 className={styles.ctaTitle}>Punya Pertanyaan Khusus?</h2>
              <p className={styles.ctaDesc}>
                Hubungi tim operasional kami untuk penawaran khusus paket langganan atau layanan perusahaan.
              </p>
            </div>
            <a
              href="https://wa.me/6281111103123"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaBtn}
              id="btn-tanya-cs"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
              </svg>
              Tanya CS Kami
            </a>
          </div>
        </section>
      </main>

      <Footer />
      <BottomNav active="layanan" />
      <FAB />
    </div>
  );
}
