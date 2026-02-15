"use client";

import styles from "./Gallery.module.css";

const images = [
    "https://images.unsplash.com/photo-1541696490-8744a57dc24e?q=80&w=2574&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?q=80&w=2669&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=2629&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1626082927389-d4216d72b318?q=80&w=2670&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1541544741938-0af808871cc0?q=80&w=2669&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1580651315530-69c8e0026377?q=80&w=2670&auto=format&fit=crop",
];

export default function Gallery() {
    return (
        <section className={styles.gallery} id="gallery">
            <div className={styles.container}>
                <h2>Food Gallery</h2>
                <div className={styles.grid}>
                    {images.map((src, index) => (
                        <div key={index} className={styles.item}>
                            <img src={src} alt={`Gallery item ${index + 1}`} loading="lazy" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
