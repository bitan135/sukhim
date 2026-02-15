"use client";

import styles from "./Reviews.module.css";
import { Star } from "lucide-react";

const reviews = [
    {
        name: "Rohan Das",
        rating: 5,
        text: "The best momos in Newtown! The spicy chutney is to die for. Highly recommended!",
    },
    {
        name: "Priya Sharma",
        rating: 5,
        text: "Authentic taste and very affordable. The Chicken Thukpa is my favorite comfort food here.",
    },
    {
        name: "Amit Roy",
        rating: 4,
        text: "Great street food vibe. Service is quick and the food is always fresh. Love the Fried Rice.",
    },
    {
        name: "Sreya Gupta",
        rating: 5,
        text: "Discovered this gem recently. The Lollipop is crispy and juicy. Will order again!",
    },
];

export default function Reviews() {
    return (
        <section className={styles.reviews} id="reviews">
            <div className={styles.container}>
                <h2>What Our Customers Say</h2>
                <div className={styles.grid}>
                    {reviews.map((review, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.header}>
                                <div className={styles.avatar}>{review.name.charAt(0)}</div>
                                <div>
                                    <h3>{review.name}</h3>
                                    <div className={styles.stars}>
                                        {[...Array(review.rating)].map((_, i) => (
                                            <Star key={i} size={14} fill="#FFD700" stroke="none" />
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <p>"{review.text}"</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
