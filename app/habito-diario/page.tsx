import type { Metadata } from "next";
import { Sora } from "next/font/google";
import LandingHabito from "./LandingHabito";

const sora = Sora({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Mais que notícia, um hábito — assine O GLOBO",
  description:
    "Newsletter às 6h, podcast no trajeto, app o dia todo, Globo Mais à noite. Um dia bem informado por R$ 1,33.",
};

export default function Page() {
  return (
    <div className={sora.variable}>
      <LandingHabito />
    </div>
  );
}
