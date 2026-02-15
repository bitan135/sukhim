"use client";

import styles from "./About.module.css";
import { siteConfig } from "@/data/siteConfig";

export default function About() {
    return (
        <section className={styles.about} id="about">
            <div className={styles.container}>
                <h2>About Us</h2>
                <p>
                    Welcome to <span className={styles.highlight}>{siteConfig.name}</span>, your go-to spot for authentic Tibetan and Chinese street food in New Town, Kolkata.
                    Nestled near the Box Bridge, we bring you the steaming hot flavors of the mountains right here in the city.
                    From our juicy Momos to spicy Chowmein and comforting Thukpa, every dish is prepared fresh with high-quality ingredients and a passion for taste.
                </p>
                <p>
                    Whether you are looking for a quick snack or a hearty meal, we promise affordability without compromising on hygiene or flavor.
                    Come visit us or order online via WhatsApp!
                </p>
            </div>
        </section>
    );
}
