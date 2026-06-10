import Image from "next/image";
import styles from "./CarCard.module.css";

export type CarStatus = "available" | "booked" | "limited";

export interface CarData {
  id: number;
  name: string;
  year: number;
  transmission: string;
  seats: number;
  fuel: string;
  pricePerDay: number;
  status: CarStatus;
  badge?: string;
  image: string;
  category: string;
}

interface CarCardProps {
  car: CarData;
}

const STATUS_BADGE: Record<CarStatus, { label: string; className: string }> = {
  available: { label: "Available Now", className: styles.badgeAvailable },
  booked: { label: "Currently Booked", className: styles.badgeBooked },
  limited: { label: "Limited Stock", className: styles.badgeLimited },
};

const BADGE_EXTRA: Record<string, string> = {
  Hybrid: styles.badgeHybrid,
  Favorite: styles.badgeFavorite,
};

function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID").format(price);
}

export default function CarCard({ car }: CarCardProps) {
  const statusBadge = STATUS_BADGE[car.status];
  const isBooked = car.status === "booked";

  return (
    <article className={styles.card}>
      {/* Image */}
      <div className={styles.imageWrapper}>
        <Image
          src={car.image}
          alt={car.name}
          fill
          className={styles.image}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
        />
        {/* Status Badge */}
        {car.badge ? (
          <span className={`${styles.badge} ${BADGE_EXTRA[car.badge] ?? styles.badgeAvailable}`}>
            {car.badge}
          </span>
        ) : (
          <span className={`${styles.badge} ${statusBadge.className}`}>
            {statusBadge.label}
          </span>
        )}
      </div>

      {/* Body */}
      <div className={styles.body}>
        <h3 className={styles.carName}>{car.name}</h3>

        {/* Meta: year, transmission, seats (desktop) */}
        <div className={styles.meta}>
          <span className={styles.metaItem}>
            {/* Calendar Icon */}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            {car.year}
          </span>
          <span className={styles.metaItem}>
            {/* Settings Icon */}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14" />
            </svg>
            {car.transmission}
          </span>
          <span className={styles.metaItem}>
            {/* Users Icon */}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            {car.seats} Kursi
          </span>
        </div>

        {/* Mobile Spec Row */}
        <div className={styles.specRow}>
          <span className={styles.specItem}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
            </svg>
            {car.seats}
          </span>
          <span className={styles.specItem}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14" />
            </svg>
            {car.transmission}
          </span>
          <span className={styles.specItem}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 22h18M4 9h16M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18" />
              <path d="M18 22V9" />
            </svg>
            {car.fuel}
          </span>
        </div>

        {/* Price + CTA (Desktop) */}
        <div className={styles.footer}>
          <div className={styles.priceBlock}>
            <span className={styles.priceLabel}>Mulai Dari</span>
            <span className={styles.price}>
              Rp {formatPrice(car.pricePerDay)}
              <span className={styles.pricePer}> /24j</span>
            </span>
          </div>
          {isBooked ? (
            <button className={styles.btnFull} disabled>Full</button>
          ) : (
            <button className={styles.btnSewa}>Sewa</button>
          )}
        </div>

        {/* CTA Mobile (full width) */}
        {isBooked ? (
          <button className={styles.btnFullMobile} disabled>Tidak Tersedia</button>
        ) : (
          <button className={styles.btnSewaMobile}>Sewa Sekarang</button>
        )}
      </div>
    </article>
  );
}
