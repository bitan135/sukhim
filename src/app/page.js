import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import BestSellers from "@/components/BestSellers";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <Hero />
      <BestSellers />
      <About />
      <Menu />
      <Gallery />
      <Reviews />
    </main>
  );
}
