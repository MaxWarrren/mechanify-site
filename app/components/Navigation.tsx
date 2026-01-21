"use client";



import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import styles from "./Navigation.module.css";

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { href: "/#solution", label: "Solution" },
        { href: "/#features", label: "Features" },
        { href: "/#comparison", label: "Why Us" },
        { href: "/contact", label: "Contact" },
    ];

    return (
        <header className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    <Image
                        src="/logo.png"
                        alt="Mechanify"
                        width={140}
                        height={28}
                        className={styles.logoImage}
                        priority
                        unoptimized
                    />
                </Link>

                <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.mobileOpen : ""}`}>
                    <ul className={styles.navList}>
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className={styles.navLink}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <Link href="/contact" className={styles.ctaButton}>
                    Get Started
                </Link>

                <button
                    className={styles.mobileToggle}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle mobile menu"
                >
                    <span className={`${styles.hamburger} ${isMobileMenuOpen ? styles.open : ""}`}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </span>
                </button>
            </div>

            {isMobileMenuOpen && (
                <div className={styles.mobileOverlay} onClick={() => setIsMobileMenuOpen(false)} />
            )}
        </header>
    );
}
