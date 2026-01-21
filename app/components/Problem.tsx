import styles from "./Problem.module.css";


import DashboardPreview from "./DashboardPreview";


export default function Problem() {
    return (
        <section className={styles.section} id="problem">
            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.badge}>Next-Gen Workflow</span>
                    <h2 className={styles.title}>Unified Search & AI Assistance</h2>
                    <p className={styles.subtitle}>
                        Transform your shop&apos;s technical library into a private, searchable knowledge base
                        that understands your documentation as well as your senior techs do.
                    </p>
                </div>

                <div className={styles.graphicContainer}>
                    <DashboardPreview />
                </div>
            </div>
        </section>
    );
}
