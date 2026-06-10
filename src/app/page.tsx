import Link from "next/link";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import FAB from "@/components/FAB/FAB";
import BottomNav from "@/components/BottomNav/BottomNav";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <Navbar />

      <main style={{ flex: 1 }}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <span className={styles.tagline}>Sewa Kendaraan Padang</span>
            <h1 className={styles.title}>
              Perjalanan Nyaman Dengan Armada <span className={styles.titleHighlight}>Terbaik</span>
            </h1>
            <p className={styles.subtitle}>
              Sewa mobil dan motor terpercaya di Padang. Layanan profesional, unit bersih dan terawat, tersedia pilihan lepas kunci atau dengan pengemudi.
            </p>
            <div className={styles.ctaGroup}>
              <Link href="/katalog-mobil" className={styles.btnPrimary}>
                Jelajahi Katalog Mobil
              </Link>
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className={styles.btnSecondary}>
                Hubungi via WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className={styles.features}>
          {/* Feature 1 */}
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className={styles.featureTitle}>Unit Bersih & Aman</h3>
            <p className={styles.featureDesc}>
              Semua kendaraan kami melalui proses sanitasi dan pemeriksaan rutin sebelum diserahkan kepada Anda.
            </p>
          </div>

          {/* Feature 2 */}
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className={styles.featureTitle}>Harga Kompetitif</h3>
            <p className={styles.featureDesc}>
              Tarif sewa transparan tanpa biaya tersembunyi. Dapatkan harga terbaik dengan berbagai promo menarik.
            </p>
          </div>

          {/* Feature 3 */}
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className={styles.featureTitle}>Layanan 24/7</h3>
            <p className={styles.featureDesc}>
              Customer support kami siap membantu Anda kapan saja untuk reservasi darurat maupun informasi layanan.
            </p>
          </div>
        </section>
      </main>

      <Footer />
      <BottomNav />
      <FAB />
    </div>
  );
}
