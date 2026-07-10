import type { Metadata } from "next";
import { Crimson_Pro, Work_Sans } from "next/font/google";
import LandingImpresso from "./LandingImpresso";

const crimson = Crimson_Pro({ subsets: ["latin"], variable: "--font-serif" });
const workSans = Work_Sans({ subsets: ["latin"], variable: "--font-ui" });

export const metadata: Metadata = {
  title: "O jornal impresso na sua porta — RJ, SP, MG e ES",
  description:
    "Impresso 7 dias por semana, entregue em casa no Rio, São Paulo, Minas e Espírito Santo. O ritual do papel por R$ 44,90/mês nos 3 primeiros meses.",
};

export default function Page() {
  return (
    <div className={`${crimson.variable} ${workSans.variable}`}>
      <LandingImpresso />
    </div>
  );
}
