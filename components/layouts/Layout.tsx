import React from "react";
import { Montserrat } from "next/font/google";
import Header from "../Header";
import Footer from "../Footer";

const montserrat = Montserrat({ subsets: ["latin"], display: "swap" });

type LayoutProps = {
  children: React.ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return (
   <div className={`${montserrat.className} min-h-screen flex flex-col`}>
  <Header />

  <div className="flex flex-grow  mx-0 md:mx-42   justify-center my-10 ">
    
    {children}
  </div>

  <Footer />
</div>

  );
}
