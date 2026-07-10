import type { Metadata } from "next";
import { Libre_Franklin, Source_Serif_4 } from "next/font/google";
import LandingCredibilidade from "./LandingCredibilidade";

const franklin = Libre_Franklin({ subsets: ["latin"], variable: "--font-ui" });
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "O jornal que o Brasil cita — assine O GLOBO",
  description:
    "Um século de jornalismo verificado, premiado e independente. Assine e leia quem faz a notícia.",
};

export default function Page() {
  return (
    <div className={`${franklin.variable} ${sourceSerif.variable}`}>
      <LandingCredibilidade />
    </div>
  );
}
