"use client";

import { motion } from "framer-motion";
import styles from "./BestSellers.module.css";
import { siteConfig } from "@/data/siteConfig";
import { Star } from "lucide-react";

const bestSellers = [
    { name: "Chicken Momo", price: 90, image: "https://images.unsplash.com/photo-1626804475297-411f7c7569e2?q=80&w=2670&auto=format&fit=crop" },
    { name: "Chicken Chowmein", price: 100, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=2573&auto=format&fit=crop" },
    { name: "Chicken Lollipop", price: 160, image: "https://images.unsplash.com/photo-1626082927389-d4216d72b318?q=80&w=2670&auto=format&fit=crop" },
];

export default function BestSellers() {
    return (
        <section className={styles.section}>
            <motion.div
                className={styles.container}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
            >
                <h2>Best Sellers</h2>
                <div className={styles.grid}>
                    {bestSellers.map((item, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.imageContainer}>
                                <img src={item.image} alt={item.name} className={styles.image} />
                                <div className={styles.badge}>Top Rated</div>
                            </div>
                            <div className={styles.content}>
                                <h3>{item.name}</h3>
                                <div className={styles.rating}>
                                    <Star size={14} fill="#FFD700" stroke="none" />
                                    <Star size={14} fill="#FFD700" stroke="none" />
                                    <Star size={14} fill="#FFD700" stroke="none" />
                                    <Star size={14} fill="#FFD700" stroke="none" />
                                    <Star size={14} fill="#FFD700" stroke="none" />
                                    <span>(5.0)</span>
                                </div>
                                <div className={styles.footer}>
                                    <span className={styles.price}>₹{item.price}</span>
                                    <a
                                        href={`https://wa.me/${siteConfig.whatsapp}?text=Hi, I want to order ${item.name}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.orderBtn}
                                    >
                                        Order Now
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
