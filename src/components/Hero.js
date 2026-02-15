"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import styles from "./Hero.module.css";
import Link from "next/link";
import { MapPin, ShoppingBag } from "lucide-react";

export default function Hero() {
    const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hi, I want to order food.")}`;

    return (
        <section className={styles.hero} id="hero">
            <div className={styles.overlay}></div>
            <div className={styles.content}>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    Authentic Momos & Chinese Food in Newtown
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    Fresh, affordable, and delicious street food made with love.
                    <br /> Located at New Town Box Bridge.
                </motion.p>
                <motion.div
                    className={styles.buttons}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.primaryBtn}
                    >
                        <ShoppingBag size={20} /> Order on WhatsApp
                    </a>
                    <a
                        href={siteConfig.googleMapsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.secondaryBtn}
                    >
                        <MapPin size={20} /> Get Directions
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
