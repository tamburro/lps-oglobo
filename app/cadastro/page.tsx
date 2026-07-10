import type { Metadata } from "next";
import { Newsreader, Inter_Tight } from "next/font/google";
import LandingCadastro from "./LandingCadastro";

const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-serif" });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-ui" });

export const metadata: Metadata = {
  title: "Leia esta reportagem completa grátis",
  description:
    "Cadastre seu e-mail e leia 1 reportagem completa do O GLOBO por mês, grátis. Sem cartão, sem compromisso.",
};

export default function Page() {
  return (
    <div className={`${newsreader.variable} ${interTight.variable}`}>
      <LandingCadastro />
    </div>
  );
}
