import { FiArrowRight } from "react-icons/fi";
import styles from "@/styles/Constellation.module.css";

type ConstellationProps = {
  count: number;
  texts: readonly string[];
};

export function Constellation({ count, texts }: ConstellationProps) {
  if (count < 1) return null;

  return (
    <div className={styles.sky}>
      <ul className={styles.stars} aria-label="Categorías">
        {Array.from({ length: count }, (_, index) => (
          <li key={index} className={styles.point}>
            {index < count - 1 && (
              <svg
                className={styles.line}
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 100 C24 62 76 38 100 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="0.1 7"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            )}
            <svg
              className={styles.star}
              style={{
                animationDuration: `${3200 + (index * 730) % 1900}ms`,
                animationDelay: `-${index * 1570}ms`,
              }}
              viewBox="0 0 40 40"
              aria-hidden="true"
            >
              <path fill="currentColor" d="M20 0 24 16 40 20 24 24 20 40 16 24 0 20 16 16Z" />
            </svg>
            {texts[index] && (
              <span className={styles.label}>
                {texts[index]} <FiArrowRight aria-hidden="true" />
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
