"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import menuData from "@/data/menu.json";
import styles from "./Menu.module.css";
import { siteConfig } from "@/data/siteConfig";
import { MessageCircle } from "lucide-react";

export default function Menu() {
    const [activeCategory, setActiveCategory] = useState(menuData[0].category);

    const handleOrder = (itemName) => {
        const message = `Hi, I want to order ${itemName}`;
        const url = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
        window.open(url, "_blank");
    };

    return (
        <section className={styles.menuSection} id="menu">
            <motion.div
                className={styles.container}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
            >
                <h2>Our Menu</h2>
                <div className={styles.categories}>
                    {menuData.map((cat) => (
                        <button
                            key={cat.category}
                            className={`${styles.categoryBtn} ${activeCategory === cat.category ? styles.active : ""}`}
                            onClick={() => setActiveCategory(cat.category)}
                        >
                            {cat.category}
                        </button>
                    ))}
                </div>

                <div className={styles.itemsGrid}>
                    {menuData
                        .find((cat) => cat.category === activeCategory)
                        ?.items.map((item, index) => (
                            <div key={index} className={styles.menuItem}>
                                <div className={styles.itemInfo}>
                                    <h3>{item.name}</h3>
                                    <span className={styles.price}>₹{item.price}</span>
                                </div>
                                <button
                                    className={styles.orderBtn}
                                    onClick={() => handleOrder(item.name)}
                                >
                                    <MessageCircle size={16} /> Order
                                </button>
                            </div>
                        ))}
                    {menuData.find((cat) => cat.category === activeCategory)?.items.length === 0 && (
                        <p className={styles.empty}>Items coming soon...</p>
                    )}
                </div>
            </motion.div>
        </section>
    );
}
