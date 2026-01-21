import styles from "./Trust.module.css";

const trustPoints = [
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
        ),
        title: "Your Data Stays Private",
        description: "Your manuals remain private to your shop. We do not share, reuse, or train on your data.",
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
        ),
        title: "Isolated Systems",
        description: "Every system is isolated and built specifically for your operation. No cross-client access.",
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <path d="M12 18v-6" />
                <path d="M9 15l3 3 3-3" />
            </svg>
        ),
        title: "Data Ownership",
        description: "Data ownership stays with you. Your documentation, your system, your control.",
    },
];

export default function Trust() {
    return (
        <section className={styles.section} id="trust">
            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.badge}>Security</span>
                    <h2 className={styles.title}>Trust & Assurance</h2>
                    <p className={styles.subtitle}>
                        Your documentation is valuable. We treat it that way.
                    </p>
                </div>

                <div className={styles.grid}>
                    {trustPoints.map((point, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.iconContainer}>
                                {point.icon}
                            </div>
                            <h3 className={styles.cardTitle}>{point.title}</h3>
                            <p className={styles.cardDescription}>{point.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
