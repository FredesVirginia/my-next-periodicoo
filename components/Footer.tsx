import { Montserrat } from "next/font/google";
import { CottonIcon } from "./formas/CottonIcon";

const montserrat = Montserrat({ subsets: ["latin"], display: "swap" });

export default function Footer() {
  return (
    <footer className={`${montserrat.className} mt-5 bg-[#102838] text-white`}>
      <div className="mx-auto flex w-[88%] max-w-[94rem] flex-col items-center gap-3 py-5 text-center lg:flex-row lg:justify-between lg:gap-8 lg:py-6">
        <p className="flex items-center gap-2 whitespace-nowrap">
          <CottonIcon className="text-[#ffe1a7]" />
          <span className="text-lg font-bold tracking-[-0.045em] lowercase">
            Bolas de Algodón
          </span>
          <span className="text-xs text-white/70">© 2027</span>
        </p>
        <p className="text-balance text-sm leading-relaxed text-white/85">
          Lo importante no es saber, es deducir. Y si no, improvisar con estilo.
        </p>
        <p className="text-xs font-semibold text-[#ffe1a7] lg:border-l lg:border-white/25 lg:pl-6">
          JonhCleinDev
        </p>
      </div>
    </footer>
  );
}
