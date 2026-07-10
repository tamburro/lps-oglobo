import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import LandingPersonalizada from "./LandingPersonalizada";

const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Monte o seu O GLOBO",
  description:
    "Escolha o que você ama ler — Economia, Política, Rio, Esportes, Cultura — e veja a assinatura se moldar a você.",
};

export default function Page() {
  return (
    <div className={grotesk.variable}>
      <LandingPersonalizada />
    </div>
  );
}
