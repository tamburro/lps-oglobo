import type { Metadata } from "next";
import { Fraunces, Archivo } from "next/font/google";
import LandingNarrativa from "./LandingNarrativa";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const archivo = Archivo({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Os rios invisíveis — uma reportagem imersiva",
  description:
    "Sob o asfalto do Rio, dezenas de rios enterrados continuam correndo. Uma reportagem imersiva — leia até onde todo mundo pode, e descubra o que só assinante vê.",
};

export default function Page() {
  return (
    <div className={`${fraunces.variable} ${archivo.variable}`}>
      <LandingNarrativa />
    </div>
  );
}
