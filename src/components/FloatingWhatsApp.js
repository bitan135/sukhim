"use client";

import { MessageCircle } from "lucide-react";
import styles from "./FloatingWhatsApp.module.css";
import { siteConfig } from "@/data/siteConfig";

export default function FloatingWhatsApp() {
    const message = "Hi, I would like to know more about SUKHIM.";
    const link = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;

    return (
        <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.fab}
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle size={28} />
        </a>
    );
}
