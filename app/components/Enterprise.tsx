import styles from "./Enterprise.module.css";

const enterpriseFeatures = [
    "Multi-location access with centralized management",
    "Large manual libraries across vehicle brands",
    "Custom domains and branding options",
    "Advanced usage controls and permissions",
    "Optional private deployments",
    "Dedicated account management",
];

export default function Enterprise() {
    return (
        <section className={styles.section} id="enterprise">
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.textContent}>
                        <span className={styles.badge}>Enterprise</span>
                        <h2 className={styles.title}>
                            Multi-Location & Enterprise Shops
                        </h2>
                        <p className={styles.description}>
                            For larger operations with multiple locations or extensive documentation
                            requirements, we offer enhanced capabilities designed for scale.
                        </p>

                        <ul className={styles.featuresList}>
                            {enterpriseFeatures.map((feature, index) => (
                                <li key={index} className={styles.featureItem}>
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className={styles.checkIcon}
                                    >
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.visualContainer}>
                        <div className={styles.visual}>
                            <div className={styles.locationGrid}>
                                <div className={styles.location}>
                                    <div className={styles.locationIcon}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                            <circle cx="12" cy="10" r="3" />
                                        </svg>
                                    </div>
                                    <span>Phoenix, AZ</span>
                                    <div className={styles.statusDot}></div>
                                </div>
                                <div className={styles.location}>
                                    <div className={styles.locationIcon}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                            <circle cx="12" cy="10" r="3" />
                                        </svg>
                                    </div>
                                    <span>Dallas, TX</span>
                                    <div className={styles.statusDot}></div>
                                </div>
                                <div className={styles.location}>
                                    <div className={styles.locationIcon}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                            <circle cx="12" cy="10" r="3" />
                                        </svg>
                                    </div>
                                    <span>Denver, CO</span>
                                    <div className={styles.statusDot}></div>
                                </div>
                                <div className={styles.location}>
                                    <div className={styles.locationIcon}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                            <circle cx="12" cy="10" r="3" />
                                        </svg>
                                    </div>
                                    <span>Miami, FL</span>
                                    <div className={styles.statusDot}></div>
                                </div>
                            </div>
                            <div className={styles.centerHub}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                                    <path d="M2 17l10 5 10-5" />
                                    <path d="M2 12l10 5 10-5" />
                                </svg>
                                <span>Central AI Hub</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
