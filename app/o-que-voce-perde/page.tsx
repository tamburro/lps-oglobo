import type { Metadata } from "next";
import { Lora, IBM_Plex_Mono } from "next/font/google";
import LandingPerda from "./LandingPerda";

const lora = Lora({ subsets: ["latin"], variable: "--font-serif" });
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "O que você deixa de saber",
  description:
    "Todos os dias, reportagens exclusivas do O GLOBO ficam fora do seu alcance. Veja o custo de não saber.",
};

export default function Page() {
  return (
    <div className={`${lora.variable} ${plexMono.variable}`}>
      <LandingPerda />
    </div>
  );
}
