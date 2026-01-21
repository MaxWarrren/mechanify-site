import Link from "next/link";
import styles from "./Cta.module.css";

export default function Cta() {
    return (
        <section className={styles.section} id="cta">
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.glowOrb}></div>
                    <h2 className={styles.title}>
                        Let&apos;s Build This for Your Shop
                    </h2>
                    <p className={styles.subtitle}>
                        Tell us about your manuals and your operation. We&apos;ll explain what&apos;s possible.
                    </p>
                    <Link href="/contact" className={styles.ctaButton}>
                        Contact Us
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </Link>
                    <p className={styles.statement}>
                        We build you a custom AI platform for your shop.
                    </p>
                </div>
            </div>
        </section>
    );
}
