import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import FAB from "@/components/FAB/FAB";
import BottomNav from "@/components/BottomNav/BottomNav";
import styles from "./page.module.css";

export default function KontakPage() {
  return (
    <div className={styles.container}>
      <Navbar />

      <main className={styles.main}>
        {/* Banner Section */}
        <section className={styles.heroBanner}>
          <div className={styles.heroOverlay} />
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Hubungi Kami</h1>
            <p className={styles.heroSubtitle}>
              Hubungi kami kapan saja. Tim kami siap melayani reservasi dan menjawab pertanyaan Anda.
            </p>
          </div>
        </section>

        {/* Contact Content */}
        <section className={styles.contactSection}>
          <div className={styles.contactGrid}>
            {/* Info Cards */}
            <div className={styles.infoCol}>
              <h2 className={styles.sectionTitle}>Informasi Kontak</h2>
              <p className={styles.sectionDesc}>
                Jangan ragu untuk menghubungi kami melalui media komunikasi berikut untuk kebutuhan rental Anda.
              </p>

              <div className={styles.cardList}>
                {/* Phone/WhatsApp */}
                <div className={styles.infoCard}>
                  <div className={styles.infoIcon}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.59a16 16 0 0 0 5.5 5.5l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className={styles.cardTitle}>Telepon / WhatsApp</h3>
                    <p className={styles.cardValue}>+62 812-3456-7890</p>
                    <p className={styles.cardSub}>Respons cepat 24 jam</p>
                  </div>
                </div>

                {/* Email */}
                <div className={styles.infoCard}>
                  <div className={styles.infoIcon}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <h3 className={styles.cardTitle}>Email</h3>
                    <p className={styles.cardValue}>info@rentalmantap.com</p>
                    <p className={styles.cardSub}>Kami balas dalam 24 jam</p>
                  </div>
                </div>

                {/* Jam Operasional */}
                <div className={styles.infoCard}>
                  <div className={styles.infoIcon}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div>
                    <h3 className={styles.cardTitle}>Jam Operasional</h3>
                    <p className={styles.cardValue}>Setiap Hari: 24 Jam</p>
                    <p className={styles.cardSub}>Termasuk hari libur nasional</p>
                  </div>
                </div>

                {/* Alamat */}
                <div className={styles.infoCard}>
                  <div className={styles.infoIcon}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <h3 className={styles.cardTitle}>Lokasi Kantor</h3>
                    <p className={styles.cardValue}>Jl. Khatib Sulaiman No. 123, Padang</p>
                    <p className={styles.cardSub}>Sumatera Barat, Indonesia</p>
                  </div>
                </div>
              </div>

              {/* Call to action */}
              <div className={styles.ctaBox}>
                <h3 className={styles.ctaTitle}>Butuh Respon Instan?</h3>
                <p className={styles.ctaDesc}>
                  Silakan chat WhatsApp kami langsung untuk memeriksa ketersediaan kendaraan hari ini.
                </p>
                <a
                  href="https://wa.me/6281234567890?text=Halo%20Rental%20Mantap,%20saya%20ingin%20tanya%20sewa%20kendaraan..."
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.waBtn}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.703 1.456h.004c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
                  </svg>
                  Hubungi via WhatsApp
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className={styles.mapCol}>
              <h2 className={styles.sectionTitle}>Lokasi Kami</h2>
              <p className={styles.sectionDesc}>
                Kunjungi kantor kami untuk serah terima unit lepas kunci atau diskusi kerjasama.
              </p>
              
              <div className={styles.mapWrapper}>
                <iframe
                  title="Lokasi Kantor Rental Mantap"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.3102434685324!2d100.35850937476839!3d-0.9143743353380295!2m3!1f0!2f0!3f0!2m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2fd4b8cf6b4845ad%3A0x8e833446bc6b0a02!2sJl.%20Khatib%20Sulaiman%2C%20Padang%20Barat%2C%20Kota%20Padang%2C%20Sumatera%20Barat!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  id="google-maps-iframe"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BottomNav active="kontak" />
      <FAB />
    </div>
  );
}
