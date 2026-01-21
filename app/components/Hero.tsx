import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
    return (
        <section className={styles.hero} id="hero">
            <div className={styles.backgroundImage}>
                <div className={styles.overlay}></div>
            </div>

            <div className={styles.container}>
                <div className={styles.content}>
                    <a href="https://axiondigital.io" target="_blank" rel="noopener noreferrer" className={styles.powerTag}>
                        Powered by Axion Digital
                    </a>
                    <h1 className={styles.headline}>
                        ChatGPT for your Repair Manuals
                    </h1>
                    <p className={styles.subheadline}>
                        We turn your shop&apos;s technical documentation into a secure, searchable AI
                        your technicians can rely on.
                    </p>
                    <div className={styles.ctas}>
                        <Link href="/contact" className={styles.primaryCta}>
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
                        <a href="#solution" className={styles.secondaryCta}>
                            See How It Works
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
                                <path d="M12 5v14M5 12l7 7 7-7" />
                            </svg>
                        </a>
                    </div>
                </div>

                <div className={styles.scrollIndicator}>
                    <div className={styles.scrollLine}></div>
                </div>
            </div>
        </section>
    );
}
