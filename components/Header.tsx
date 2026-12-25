import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { MdClose, MdMenu } from "react-icons/md";
import { TiHome } from "react-icons/ti";
import { CottonIcon } from "./formas/CottonIcon";
import Intro from "./layouts/Intro";
import styles from "@/styles/Intro.module.css";

export default function Header() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const mostrarIntro = ["/blog", "/about"].includes(router.pathname);

  const navigation = (
    <nav
      aria-label="Principal"
      className={mostrarIntro ? styles.navigation : "flex items-center justify-between bg-gray-200 px-5 pt-20 pb-16 md:py-20 md:pl-52 md:pr-32"}
    >
      <h2 className={mostrarIntro ? styles.brand : "text-sky-900 h1-description md:flex-[2]"}>
        {mostrarIntro && <CottonIcon />}
        Bolas de Algodón
      </h2>
      <button
        type="button"
        className="md:hidden p-2 -mr-2"
        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuOpen}
        aria-controls="blog-menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <MdClose size={28} /> : <MdMenu size={28} />}
      </button>
      <div
        id="blog-menu"
        className={`${menuOpen ? "flex" : "hidden"} md:flex items-center max-md:absolute max-md:z-10 max-md:flex-col max-md:gap-4 max-md:rounded-2xl max-md:p-5 ${mostrarIntro ? styles.menu : "font-bold text-gray-700 max-md:top-20 max-md:right-12 max-md:w-80 max-md:bg-gray-100 md:flex-[3] md:justify-center md:gap-10"}`}
      >
        <Link href="/blog" aria-label="Inicio">
          <TiHome className="hidden md:block text-xl" />
          <span className="md:hidden">Inicio</span>
        </Link>
        <Link href="/about">Sobre Mí</Link>
        {["Desarrollo Web", "Existencialismo"].map((label) => (
          <div key={label} className="relative group">
            {label}
            <span className="hidden md:block absolute left-1/2 -translate-x-1/2 mt-2 px-3 py-1 rounded bg-gray-800 text-white text-xs opacity-0 group-hover:opacity-100 transition pointer-events-none z-10 whitespace-nowrap">
              Próximamente
            </span>
          </div>
        ))}
        <a href="https://portfolio-wpmr.vercel.app/" target="_blank" rel="noopener noreferrer">
          Sitio Web
        </a>
      </div>
    </nav>
  );

  return mostrarIntro ? <Intro>{navigation}</Intro> : navigation;
}
