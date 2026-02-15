"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";
import { siteConfig } from "@/data/siteConfig";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <nav className={styles.navbar}>
            <div className={styles.container}>
                <div className={styles.logo}>
                    <Link href="/">{siteConfig.name}</Link>
                </div>
                <div className={`${styles.menu} ${isOpen ? styles.active : ""}`}>
                    <Link href="#hero" onClick={toggleMenu} className={styles.link}>Home</Link>
                    <Link href="#about" onClick={toggleMenu} className={styles.link}>About</Link>
                    <Link href="#menu" onClick={toggleMenu} className={styles.link}>Menu</Link>
                    <Link href="#reviews" onClick={toggleMenu} className={styles.link}>Reviews</Link>
                    <Link href="#contact" onClick={toggleMenu} className={styles.link}>Contact</Link>
                </div>
                <div className={styles.hamburger} onClick={toggleMenu}>
                    <span className={styles.bar}></span>
                    <span className={styles.bar}></span>
                    <span className={styles.bar}></span>
                </div>
            </div>
        </nav>
    );
}
