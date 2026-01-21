"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
import styles from "./contact.module.css";

export default function ContactPage() {
    useEffect(() => {
        (async function () {
            const cal = await getCalApi({ "namespace": "mechanify" });
            cal("ui", { "hideEventTypeDetails": false, "layout": "month_view" });
        })();
    }, []);

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.badge}>Contact</span>
                    <h1 className={styles.title}>Book a Demo</h1>
                    <p className={styles.subtitle}>
                        Schedule a 15-minute call to see how Mechanify transforms your documentation.
                    </p>
                </div>
                <div style={{ width: "100%", height: "700px" }}>
                    <Cal
                        namespace="mechanify"
                        calLink="maxwellwarren/mechanify"
                        style={{ width: "100%", height: "100%" }}
                        config={{ "layout": "month_view" }}
                    />
                </div>
            </div>
        </div>
    );
}
