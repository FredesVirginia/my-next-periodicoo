import { Lightning } from "@/components/animation/rayos";
import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/router";
import { useState } from "react";
import { CottonIcon } from "@/components/formas/CottonIcon";
import { Constellation } from "@/components/formas/Constellation";
import { FiSend } from "react-icons/fi";
import styles from "@/styles/Home.module.css";
import FONDO1 from "../public/assets/img/fondo3.jpg";
import ME from "../public/assets/img/yoooooooooooooo.png";

const categories = ["Desarrollo Web", "Existencialismo", "Mamarachismo Ilustrado"];

export default function Home() {
  const router = useRouter();
  const [loading, setLoing] = useState(false);

  const handleClick = () => {
    setLoing(true);
    setTimeout(() => {
      router.push(`/blog/`);
    }, 1000);
  };

  if (loading) {
    return (
      <div
        style={{ width: "100%", height: "100vh", position: "relative" }}
        className="opacity-0 transition-opacity duration-1000 ease-out"
        onAnimationEnd={(e) => {
          e.currentTarget.classList.remove("opacity-0");
          e.currentTarget.classList.add("opacity-100");
        }}
      >
        <Lightning hue={220} xOffset={0} speed={1} intensity={1} size={1} />
      </div>
    );
  }
  return (
    <div className={styles.home}>
      <Image src={FONDO1} alt="" fill priority className={styles.background} />
      <main className={styles.content}>
        <motion.h1
          className={styles.brand}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >
          <CottonIcon />
          Bolas de Algodón
        </motion.h1>

        <motion.div
          className={styles.sky}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <Constellation count={categories.length} texts={categories} />
        </motion.div>

        <motion.section
          className={styles.bio}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className={styles.profile}>
            <Image src={ME} alt="Vicky" priority className={styles.photo} />
            <div>
              <h2>Soy Vicky,</h2>
              <p>también conocida como John Clein. Desarrolladora web.</p>
            </div>
          </div>
          <p>
            Me gusta pensar que llevo dentro a un noble inglés rebelde del siglo XVII.
          </p>
          <p>
            En este blog hablo de desarrollo web, sí… Pero también de las preguntas
            que no se responden con código: reflexiones, vivencias y poemas que
            nacen del caos y la calma.
          </p>
          <motion.button
            type="button"
            onClick={handleClick}
            className={styles.button}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
          >
            <FiSend aria-hidden="true" />
            Una mente inquieta escribe así
          </motion.button>
        </motion.section>
      </main>
      <footer className={styles.footer}>
        © 2025 Fredes Virginia - Todos los derechos reservados
      </footer>
    </div>
  );
}
