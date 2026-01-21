import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    <div className={styles.brand}>
                        <Link href="/" className={styles.logo}>
                            <Image
                                src="/logo.png"
                                alt="Mechanify"
                                width={160}
                                height={32}
                                className={styles.logoImage}
                                unoptimized
                            />
                        </Link>
                        <p className={styles.tagline}>
                            We build private AI systems for your shop.
                        </p>
                    </div>

                    <div className={styles.links}>
                        <h4 className={styles.linksTitle}>Navigation</h4>
                        <ul className={styles.linksList}>
                            <li>
                                <Link href="/#solution">Solution</Link>
                            </li>
                            <li>
                                <Link href="/#features">Features</Link>
                            </li>
                            <li>
                                <Link href="/#comparison">Why Us</Link>
                            </li>
                            <li>
                                <Link href="/contact">Contact</Link>
                            </li>
                        </ul>
                    </div>

                    <div className={styles.links}>
                        <h4 className={styles.linksTitle}>Company</h4>
                        <ul className={styles.linksList}>
                            <li>
                                <Link href="/contact">Get Started</Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className={styles.divider}></div>

                <div className={styles.bottom}>
                    <p className={styles.copyright}>
                        &copy; {currentYear} Mechanify. All rights reserved.
                    </p>
                    <p className={styles.statement}>
                        We don&apos;t sell software you sign up for. We build a private AI system for your shop.
                    </p>
                </div>
            </div>
        </footer>
    );
}
