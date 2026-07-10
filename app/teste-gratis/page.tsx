import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import LandingTesteGratis from "./LandingTesteGratis";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "60 dias grátis — leia tudo sem pagar nada",
  description:
    "Experimente O GLOBO digital por 60 dias, de graça. Sem compromisso, cancele quando quiser.",
};

export default function Page() {
  return (
    <div className={dmSans.variable}>
      <LandingTesteGratis />
    </div>
  );
}
