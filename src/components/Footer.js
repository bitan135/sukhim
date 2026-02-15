import styles from "./Footer.module.css";
import { siteConfig } from "@/data/siteConfig";

export default function Footer() {
    return (
        <footer className={styles.footer} id="contact">
            <div className={styles.container}>
                <div className={styles.column}>
                    <h3>{siteConfig.name}</h3>
                    <p>{siteConfig.description}</p>
                </div>
                <div className={styles.column}>
                    <h3>Contact</h3>
                    {siteConfig.phone.map((num) => (
                        <p key={num}>
                            <a href={`tel:${num.replace(/\s/g, "")}`}>{num}</a>
                        </p>
                    ))}
                    <p>{siteConfig.address}</p>
                </div>
                <div className={styles.column}>
                    <h3>Visit Us</h3>
                    <a
                        href={siteConfig.googleMapsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.mapLink}
                    >
                        Get Directions
                    </a>
                </div>
                <div className={styles.mapContainer}>
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3683.568469502949!2d88.46889437599723!3d22.58550797948332!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027530263f91f7%3A0x62913e8954702959!2sNew%20Town%20Box%20Bridge!5e0!3m2!1sen!2sin!4v1709403337905!5m2!1sen!2sin"
                        width="100%"
                        height="200"
                        style={{ border: 0, borderRadius: "8px" }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </div>
            <div className={styles.bottom}>
                <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
            </div>
        </footer>
    );
}
