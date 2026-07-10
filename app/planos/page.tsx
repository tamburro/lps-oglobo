import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import LandingPlanos from "./LandingPlanos";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Planos e preços — escolha em 1 minuto",
  description:
    "Digital Mensal, Digital Anual ou Impresso 7 dias. Compare os 3 planos do O GLOBO e escolha sem complicação.",
};

export default function Page() {
  return (
    <div className={figtree.variable}>
      <LandingPlanos />
    </div>
  );
}
