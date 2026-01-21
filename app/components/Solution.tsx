import styles from "./Solution.module.css";

const keyPoints = [
    "Built from your uploaded manuals",
    "Private to your shop",
    "No shared data",
    "No guessing or hallucinations",
];

export default function Solution() {
    return (
        <section className={styles.section} id="solution">
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.textContent}>
                        <span className={styles.badge}>The Solution</span>
                        <h2 className={styles.title}>
                            Private AI Built for Your Shop
                        </h2>
                        <p className={styles.description}>
                            We build private AI systems that let your team search and chat with your
                            own repair manuals—accurately, securely, and with full source references.
                        </p>
                        <ul className={styles.keyPoints}>
                            {keyPoints.map((point, index) => (
                                <li key={index} className={styles.keyPoint}>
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
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.visualContainer}>
                        <div className={styles.visual}>
                            <div className={styles.aiInterface}>
                                <div className={styles.interfaceHeader}>
                                    <div className={styles.dots}>
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                    <span className={styles.interfaceTitle}>Your Private AI</span>
                                </div>
                                <div className={styles.interfaceContent}>
                                    <div className={styles.query}>
                                        <span className={styles.queryLabel}>Q:</span>
                                        <span>What is the torque spec for 2019 F-150 front brake caliper bolts?</span>
                                    </div>
                                    <div className={styles.answer}>
                                        <span className={styles.answerLabel}>A:</span>
                                        <span>The front brake caliper bracket bolts should be torqued to 184 lb-ft (250 Nm).</span>
                                    </div>
                                    <div className={styles.source}>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                            <polyline points="14 2 14 8 20 8" />
                                        </svg>
                                        <span>Source: Ford F-150 Service Manual, Section 6.4.2, Page 247</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
