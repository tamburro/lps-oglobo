import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import LandingOfertaAnual from "./LandingOfertaAnual";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Assinatura Digital Anual por 12x R$ 9,90",
  description:
    "De R$ 478,80 por 12x R$ 9,90 no primeiro ano. Acesso ilimitado ao O GLOBO por menos de R$ 0,33 por dia.",
};

export default function Page() {
  return (
    <div className={`${playfair.variable} ${inter.variable}`}>
      <LandingOfertaAnual />
    </div>
  );
}
