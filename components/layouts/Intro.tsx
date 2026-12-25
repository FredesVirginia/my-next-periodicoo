import Image from "next/image";
import type { ReactNode } from "react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import PERFIL from "../../public/assets/img/me4.jpeg";
import FONDO from "../../public/assets/img/blogFondo.jpg";
import styles from "@/styles/Intro.module.css";

const networks = [
  { name: "LinkedIn", icon: FaLinkedin, href: "https://www.linkedin.com/in/fredes-virginia-37889511b/" },
  { name: "GitHub", icon: FaGithub, href: "https://github.com/FredesVirginia" },
  { name: "Instagram", icon: FaInstagram, href: "https://www.instagram.com/jonh_clein_dev/" },
];

type IntroProps = {
  children?: ReactNode;
  compact?: boolean;
};

export default function Intro({ children, compact = false }: IntroProps) {
  return (
    <header className={compact ? `${styles.intro} ${styles.articleHeader}` : styles.intro}>
      <Image src={FONDO} alt="" fill priority sizes="100vw" className={styles.landscape} />
      <div className={styles.container}>
        {children}
        {!compact && (
          <div className={styles.profile}>
            <div className={styles.author}>
              <Image
                src={PERFIL}
                alt="Virginia Belen Fredes"
                priority
                sizes="96px"
                className={styles.portrait}
              />
              <div>
                <h1>Virginia Belen Fredes</h1>
                <div className={styles.socials}>
                  {networks.map(({ name, icon: Icon, href }) => (
                    <a key={name} href={href} aria-label={name} target="_blank" rel="noopener noreferrer">
                      <Icon aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <p>
              Bienvenido a mi blog, el rincón 🍂 donde Sherlock Holmes tomaría
              mate y escribiría ✍️ en React.
            </p>
          </div>
        )}
      </div>
    </header>
  );
}
