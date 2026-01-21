"use client";

import { useState } from "react";
import styles from "./DashboardPreview.module.css";

const DATA = {
    bronco: {
        id: "bronco",
        name: "2021 Bronco",
        breadcrumb: "Manuals > Ford > 2021 Bronco > Brakes",
        heading: "Caliper Removal & Install",
        steps: [
            "1. Remove the bracket-to-knuckle bolts and discard them. New bolts are required for reassembly.",
            "2. Support the caliper using a bungee cord. Never let the caliper hang by the flexible brake hose.",
            "3. Inspect the guide pins and dust boots for tears or hardware degradation."
        ],
        diagram: "DIAGRAM: FRONT BRAKE ASSEMBLY (4WD)",
        chat: {
            q: "What is the specific torque for the caliper bracket bolts on a 2.7L Bronco?",
            a: "For the 2021 Bronco, the front brake caliper bracket-to-knuckle bolts must be torqued to <strong>129 lb-ft (175 Nm)</strong>. You MUST use new bolts as they are torque-to-yield hardware."
        }
    },
    silverado: {
        id: "silverado",
        name: "2019 Silverado",
        breadcrumb: "Manuals > Chevy > 2019 Silverado > Engine",
        heading: "Oil Pump Replacement",
        steps: [
            "1. Drain the engine oil and remove the oil pan assembly.",
            "2. Remove the timing chain shroud to access the oil pump pickup tube.",
            "3. Unbolt the pickup tube and inspect the O-ring for any flat spots or cracks."
        ],
        diagram: "DIAGRAM: L84 ENGINE LOWER BLOCK",
        chat: {
            q: "Does the pickup tube O-ring color matter on this 5.3L Silverado?",
            a: "Yes. For the 2019 Silverado with the L84 engine, you must use the <strong>Red (thick) O-ring</strong>. Using the blue or black O-ring from older models will cause low oil pressure and potential engine failure."
        }
    },
    f150: {
        id: "f150",
        name: "2023 F-150",
        breadcrumb: "Manuals > Ford > 2023 F-150 > Electrical",
        heading: "Headlamp Assembly",
        steps: [
            "1. Disconnect the 12V battery before servicing any LED headlamp modules.",
            "2. Remove the plastic radiator cover and front grille assembly to access the lower mounting bolts.",
            "3. Tip the assembly forward and disconnect the main 16-pin connector."
        ],
        diagram: "DIAGRAM: FRONT END MODULE MOUNTS",
        chat: {
            q: "Is there a specific sequence for the grille clips on the 2023 model?",
            a: "Yes. Start from the <strong>outer edges</strong> and work toward the center. Applying pressure to the center clips first can snap the plastic tabs on the radiator support."
        }
    }
};

export default function DashboardPreview() {
    const [activeId, setActiveId] = useState("bronco");
    const activeData = DATA[activeId as keyof typeof DATA];

    return (
        <div className={styles.window}>
            <div className={styles.windowHeader}>
                <div className={styles.dots}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <div className={styles.searchBar}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <span>Search my manuals...</span>
                </div>
            </div>

            <div className={styles.windowBody}>
                <aside className={styles.sidebar}>
                    <div className={styles.sidebarGroup}>
                        <span className={styles.sidebarLabel}>Fleet</span>
                        {Object.values(DATA).map((item) => (
                            <div
                                key={item.id}
                                className={`${styles.sidebarItem} ${activeId === item.id ? styles.active : ""}`}
                                onClick={() => setActiveId(item.id)}
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="1" y="3" width="15" height="13" />
                                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                                    <circle cx="5.5" cy="18.5" r="2.5" />
                                    <circle cx="18.5" cy="18.5" r="2.5" />
                                </svg>
                                {item.name}
                            </div>
                        ))}
                    </div>
                    <div className={styles.sidebarGroup}>
                        <span className={styles.sidebarLabel}>Library</span>
                        <div className={styles.sidebarItem}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '8px' }}>
                                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                            </svg>
                            Service Data
                        </div>
                        <div className={styles.sidebarItem}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '8px' }}>
                                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                            </svg>
                            Wiring Diagrams
                        </div>
                        <div className={styles.sidebarItem}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '8px' }}>
                                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                                <line x1="12" y1="9" x2="12" y2="13" />
                                <line x1="12" y1="17" x2="12.01" y2="17" />
                            </svg>
                            Bulletins (TSBs)
                        </div>
                        <div className={styles.sidebarItem}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '8px' }}>
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="8" x2="12" y2="12" />
                                <line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                            Recall Notices
                        </div>
                        <div className={styles.sidebarItem}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '8px' }}>
                                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                            </svg>
                            Special Tools
                        </div>
                    </div>
                </aside>

                <main className={styles.mainContent}>
                    <div className={styles.breadcrumb}>
                        {activeData.breadcrumb}
                    </div>
                    <div className={styles.contentSplit}>
                        <div className={styles.docView}>
                            <h4 className={styles.heading}>{activeData.heading}</h4>
                            <div className={styles.docImage} data-label={activeData.diagram}></div>
                            {activeData.steps.map((step, i) => (
                                <p key={i} className={styles.paragraph}>{step}</p>
                            ))}
                        </div>
                        <div className={styles.chatView}>
                            <div className={styles.chatHeader}>AI Assistant</div>
                            <div className={styles.messages}>
                                <div className={`${styles.message} ${styles.user}`}>
                                    {activeData.chat.q}
                                </div>
                                <div
                                    className={`${styles.message} ${styles.bot}`}
                                    dangerouslySetInnerHTML={{ __html: activeData.chat.a }}
                                />
                            </div>
                            <div className={styles.chatInput}>
                                <div className={styles.inputField}>Ask anything...</div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
