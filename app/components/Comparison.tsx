import styles from "./Comparison.module.css";

const comparisons = [
    {
        generic: "Temporary knowledge",
        mechanify: "Persistent, always-available knowledge base",
    },
    {
        generic: "Individual access only",
        mechanify: "Team-wide access for all technicians",
    },
    {
        generic: "No source citations",
        mechanify: "Every answer backed by page references",
    },
    {
        generic: "Generic, unfocused responses",
        mechanify: "Shop-specific, precise answers",
    },
    {
        generic: "Data shared with AI provider",
        mechanify: "Your data stays private and isolated",
    },
];

export default function Comparison() {
    return (
        <section className={styles.section} id="comparison">
            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.badge}>Comparison</span>
                    <h2 className={styles.title}>Why Not Just Use ChatGPT?</h2>
                    <p className={styles.subtitle}>
                        Generic AI tools are not designed for persistent, shop-wide use. They do not
                        store your manuals, enforce accuracy, or provide consistent answers across your team.
                    </p>
                </div>

                <div className={styles.comparisonTable}>
                    <div className={styles.tableHeader}>
                        <div className={styles.headerCell}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                            </svg>
                            <span>Generic AI</span>
                        </div>
                        <div className={`${styles.headerCell} ${styles.mechanifyHeader}`}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                <polyline points="22 4 12 14.01 9 11.01" />
                            </svg>
                            <span>Mechanify</span>
                        </div>
                    </div>

                    {comparisons.map((comparison, index) => (
                        <div key={index} className={styles.row}>
                            <div className={styles.genericCell}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.xIcon}>
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                                <span>{comparison.generic}</span>
                            </div>
                            <div className={styles.mechanifyCell}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.checkIcon}>
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                                <span>{comparison.mechanify}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
