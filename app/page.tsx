import type { Metadata } from "next";
import Link from "next/link";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kit de Landing Pages — O GLOBO",
};

const LPS = [
  {
    slug: "oferta-anual",
    n: "01",
    nome: "Oferta âncora com urgência",
    angulo: "Ancoragem de preço + escassez",
    oferta: "Digital Anual",
    desc: "R$ 478,80 riscado contra 12x R$ 9,90, countdown honesto e um único CTA.",
  },
  {
    slug: "teste-gratis",
    n: "02",
    nome: "Teste grátis primeiro",
    angulo: "Reversão de risco / redução de barreira",
    oferta: "Digital Mensal · 60 dias de cortesia",
    desc: "CTA de baixo compromisso, cancelamento fácil em evidência.",
  },
  {
    slug: "credibilidade",
    n: "03",
    nome: "Prova social & autoridade",
    angulo: "Credibilidade empilhada antes de cada CTA",
    oferta: "Digital Anual",
    desc: "Assinantes, prêmios, colunistas e rigor editorial como gatilhos de clique.",
  },
  {
    slug: "o-que-voce-perde",
    n: "04",
    nome: "O que você deixa de saber",
    angulo: "Aversão à perda",
    oferta: "Digital Anual",
    desc: "O custo de ficar de fora, com tom editorial grave e jornalismo independente.",
  },
  {
    slug: "habito-diario",
    n: "05",
    nome: "Mais que notícia, um hábito",
    angulo: "Utilidade / hábito (modelo NYT)",
    oferta: "Digital Mensal",
    desc: "Notícias + newsletters + podcasts + colunistas + Globo Mais em um dia típico.",
  },
  {
    slug: "impresso",
    n: "06",
    nome: "O ritual do impresso",
    angulo: "Local, tangível, pertencimento",
    oferta: "Impresso 7 dias · RJ, SP, MG e ES",
    desc: "Seletor de estado que adapta o framing regional, entrega em casa, ritual de fim de semana.",
  },
  {
    slug: "personalizada",
    n: "07",
    nome: "Feita para o seu interesse",
    angulo: "Personalização por segmento",
    oferta: "Digital Anual",
    desc: "O leitor escolhe interesses e a proposta de valor + CTA se adaptam.",
  },
  {
    slug: "planos",
    n: "08",
    nome: "Comparador de planos",
    angulo: "Clareza de preço, menos paralisia de decisão",
    oferta: "3 planos",
    desc: "Tabela limpa com toggle mensal↔anual e plano recomendado em destaque.",
  },
  {
    slug: "narrativa",
    n: "09",
    nome: "Editorial imersivo",
    angulo: "Storytelling → conversão no pico de engajamento",
    oferta: "Digital Anual",
    desc: "Reportagem que se desenrola no scroll (GSAP) e corta no ponto de tensão.",
  },
  {
    slug: "cadastro",
    n: "10",
    nome: "Cadastro como conversão suave",
    angulo: "Soft conversion / paywall dinâmico",
    oferta: "Cadastro grátis → assinatura",
    desc: "Uma reportagem completa grátis em troca do e-mail, depois o nudge de assinatura.",
  },
];

export default function Home() {
  return (
    <main
      className={`${inter.className} min-h-screen bg-neutral-950 text-neutral-100`}
    >
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <header className="mb-14 md:mb-20">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-neutral-500">
            Kit de aquisição · protótipo de conversão
          </p>
          <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
            10 landing pages de assinatura
            <span className="block text-neutral-400">
              do jornal O GLOBO
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-400 md:text-base">
            Cada página testa um ângulo de conversão comprovado com tratamento
            visual próprio. Todas instrumentadas com{" "}
            <code className="rounded bg-neutral-800 px-1.5 py-0.5 text-xs">
              dataLayer.push
            </code>{" "}
            e prontas para A/B. Cada uma tem um{" "}
            <span className="text-neutral-200">/guide</span> documentando como
            foi construída.
          </p>
        </header>

        <ul className="grid gap-4 md:grid-cols-2">
          {LPS.map((lp) => (
            <li
              key={lp.slug}
              className="group relative rounded-xl border border-neutral-800 bg-neutral-900/60 p-6 transition-colors hover:border-neutral-600"
            >
              <div className="mb-4 flex items-baseline justify-between">
                <span className="text-xs font-semibold text-neutral-600">
                  {lp.n}
                </span>
                <span className="rounded-full border border-neutral-800 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-neutral-500">
                  {lp.oferta}
                </span>
              </div>
              <h2 className="text-lg font-semibold">
                <Link href={`/${lp.slug}`} className="focus:outline-none">
                  <span className="absolute inset-0" aria-hidden />
                  {lp.nome}
                </Link>
              </h2>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-amber-500/80">
                {lp.angulo}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                {lp.desc}
              </p>
              <div className="mt-5 flex gap-4 text-xs">
                <span className="font-medium text-neutral-200 underline-offset-4 group-hover:underline">
                  Ver página →
                </span>
                <Link
                  href={`/${lp.slug}/guide`}
                  className="relative z-10 text-neutral-500 underline-offset-4 hover:text-neutral-300 hover:underline"
                >
                  Guia de construção
                </Link>
              </div>
            </li>
          ))}
        </ul>

        <footer className="mt-16 border-t border-neutral-900 pt-8 text-xs leading-relaxed text-neutral-600">
          Protótipo / peça de portfólio. Preços, textos legais e prova social
          são placeholders a confirmar. Nenhum depoimento, citação ou foto de
          jornalista real foi utilizada.
        </footer>
      </div>
    </main>
  );
}
