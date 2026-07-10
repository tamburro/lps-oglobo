"use client";

import { useEffect, useRef } from "react";
import { OFERTAS, LEGAL } from "@/lib/offers";
import { track } from "@/lib/track";

const LP = "credibilidade";
const VARIANT = "A"; // A: "Assinar o jornal do Brasil" · B (sugerida): "Ler quem faz a notícia"
const CTA_LABEL = "Assinar o jornal que o Brasil cita";

const anual = OFERTAS.digitalAnual;

const PREMIOS = [
  "Prêmio Esso de Jornalismo",
  "Prêmio Vladimir Herzog",
  "Prêmio Rei de Espanha",
  "Prêmio SIP de Excelência",
  "Prêmio Petrobras de Jornalismo",
  "Prêmio ANJ de Liberdade de Imprensa",
];

const COLUNAS = [
  { area: "Política", seed: "colunista-pol", frase: "Quem lê entende o jogo antes do lance." },
  { area: "Economia", seed: "colunista-eco", frase: "O que o mercado vai fazer amanhã, explicado hoje." },
  { area: "Rio", seed: "colunista-rio", frase: "A cidade contada por quem anda nela." },
  { area: "Cultura", seed: "colunista-cul", frase: "O filtro do que vale seu fim de semana." },
];

function Cta({ position }: { position: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="button"
        data-variant={VARIANT}
        onClick={() => {
          track("cta_click", { lp: LP, variant: VARIANT, cta: CTA_LABEL, position });
          const dlg = document.getElementById(
            "assinar-placeholder"
          ) as HTMLDialogElement | null;
          dlg?.showModal();
        }}
        className="border-2 border-neutral-900 bg-neutral-900 px-10 py-4 font-[family-name:var(--font-ui)] text-sm font-bold uppercase tracking-[0.15em] text-white transition-colors hover:bg-white hover:text-neutral-900"
      >
        {CTA_LABEL}
      </button>
      <p className="font-[family-name:var(--font-ui)] text-xs text-neutral-500">
        12x {anual.parcela} no 1º ano · cancele quando quiser
      </p>
    </div>
  );
}

function Regua() {
  return <hr className="mx-auto my-0 w-16 border-t-2 border-neutral-900" />;
}

export default function LandingCredibilidade() {
  const viewed = useRef(false);
  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    track("lp_view", { lp: LP, variant: VARIANT });
  }, []);

  return (
    <main className="min-h-screen bg-[#fbfaf7] font-[family-name:var(--font-serif)] text-neutral-900">
      {/* Masthead */}
      <header className="border-b-4 border-double border-neutral-900 px-5 py-6 text-center">
        <p className="font-[family-name:var(--font-ui)] text-[10px] font-semibold uppercase tracking-[0.4em] text-neutral-500">
          Fundado em 1925 · Rio de Janeiro
        </p>
        <p className="mt-1 text-3xl font-black tracking-tight md:text-4xl">
          O GLOBO
        </p>
      </header>

      {/* Hero */}
      <section className="px-5 pb-16 pt-14 text-center md:pb-20 md:pt-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold leading-[1.05] md:text-6xl">
            Quando é sério,
            <br />o Brasil confere aqui.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-neutral-600">
            Há um século, O GLOBO é o jornal citado por quem decide — na
            política, no mercado e no Supremo. Assinar é ler a informação na
            fonte, verificada e assinada.
          </p>

          {/* Números — o stack de prova antes do primeiro CTA */}
          <div className="mx-auto mt-12 grid max-w-2xl grid-cols-3 divide-x divide-neutral-300 border-y border-neutral-300 py-6">
            {[
              ["100", "anos de jornalismo"],
              ["+400 mil", "assinantes digitais*"],
              ["+90", "prêmios de reportagem*"],
            ].map(([num, rotulo]) => (
              <div key={rotulo} className="px-2">
                <p className="text-2xl font-black md:text-4xl">{num}</p>
                <p className="mt-1 font-[family-name:var(--font-ui)] text-[10px] uppercase tracking-widest text-neutral-500 md:text-xs">
                  {rotulo}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Cta position="hero" />
          </div>
        </div>
      </section>

      {/* Marquee de prêmios */}
      <section
        aria-label="Prêmios de jornalismo"
        className="overflow-hidden border-y border-neutral-900 bg-neutral-900 py-3"
      >
        <div className="flex w-max [animation:marquee_38s_linear_infinite]">
          {[0, 1].map((metade) => (
            <div key={metade} aria-hidden={metade === 1} className="flex">
              {PREMIOS.map((p) => (
                <span
                  key={p}
                  className="mx-8 whitespace-nowrap font-[family-name:var(--font-ui)] text-xs font-semibold uppercase tracking-[0.25em] text-neutral-100"
                >
                  🏆 {p}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Rigor editorial */}
      <section className="px-5 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <p className="text-center font-[family-name:var(--font-ui)] text-xs font-bold uppercase tracking-[0.3em] text-neutral-500">
            Por que confiar
          </p>
          <h2 className="mt-3 text-center text-3xl font-bold md:text-4xl">
            Notícia aqui passa por três portas antes de chegar a você
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden border border-neutral-300 bg-neutral-300 md:grid-cols-3">
            {[
              [
                "01",
                "Apuração na rua",
                "Repórteres próprios em Brasília, Rio e São Paulo. Fonte primária, não release requentado.",
              ],
              [
                "02",
                "Checagem em camadas",
                "Editor, checagem e revisão jurídica quando o assunto pede. Errou? A correção é publicada, com registro.",
              ],
              [
                "03",
                "Independência declarada",
                "Assinantes — não anunciantes — são a maior fonte de receita digital. O cliente é o leitor.",
              ],
            ].map(([n, titulo, desc]) => (
              <div key={n} className="bg-[#fbfaf7] p-8">
                <p className="font-[family-name:var(--font-ui)] text-xs font-bold text-neutral-400">
                  {n}
                </p>
                <h3 className="mt-2 text-xl font-bold">{titulo}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-neutral-600">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Colunistas */}
      <section className="border-t border-neutral-300 px-5 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <p className="text-center font-[family-name:var(--font-ui)] text-xs font-bold uppercase tracking-[0.3em] text-neutral-500">
            As assinaturas que valem a assinatura
          </p>
          <h2 className="mt-3 text-center text-3xl font-bold md:text-4xl">
            Colunistas que pautam o país
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {COLUNAS.map((c) => (
              <figure key={c.area} className="text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://picsum.photos/seed/oglobo-${c.seed}/400/400?grayscale`}
                  alt={`Retrato placeholder — colunista de ${c.area}`}
                  width={200}
                  height={200}
                  loading="lazy"
                  className="mx-auto h-36 w-36 rounded-full bg-neutral-300 object-cover grayscale"
                />
                <figcaption className="mt-4">
                  <p className="font-[family-name:var(--font-ui)] text-xs font-bold uppercase tracking-[0.2em]">
                    Colunista de {c.area}
                  </p>
                  <p className="mt-2 text-[15px] italic leading-snug text-neutral-600">
                    “{c.frase}”
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-8 text-center font-[family-name:var(--font-ui)] text-[11px] text-neutral-400">
            Retratos e frases placeholder — substituir por colunistas e citações
            aprovadas.
          </p>
        </div>
      </section>

      {/* Depoimento + CTA final */}
      <section className="border-t-4 border-double border-neutral-900 px-5 py-16 text-center md:py-24">
        <div className="mx-auto max-w-2xl">
          <Regua />
          <blockquote className="mt-8 text-2xl font-bold leading-snug md:text-3xl">
            “Cancelei os agregadores. Ficou só o jornal que eu cito em
            reunião.”
          </blockquote>
          <p className="mt-4 font-[family-name:var(--font-ui)] text-xs uppercase tracking-[0.2em] text-neutral-500">
            Assinante desde 2019 · depoimento placeholder
          </p>
          <div className="mt-12">
            <Cta position="final" />
          </div>
        </div>
      </section>

      {/* Placeholder de checkout */}
      <dialog
        id="assinar-placeholder"
        className="m-auto w-[min(92vw,26rem)] border-2 border-neutral-900 bg-[#fbfaf7] p-8 text-center backdrop:bg-neutral-900/70"
      >
        <p className="text-xl font-bold">Próximo passo: checkout</p>
        <p className="mt-3 font-[family-name:var(--font-ui)] text-sm leading-relaxed text-neutral-600">
          Protótipo: em produção este clique abriria o checkout do plano
          Digital Anual (12x {anual.parcela} no 1º ano).
        </p>
        <form method="dialog" className="mt-6">
          <button className="border border-neutral-900 px-5 py-2 font-[family-name:var(--font-ui)] text-xs font-bold uppercase tracking-widest hover:bg-neutral-900 hover:text-white">
            Voltar
          </button>
        </form>
      </dialog>

      <footer className="border-t border-neutral-300 px-5 py-8 text-center font-[family-name:var(--font-ui)] text-[11px] leading-relaxed text-neutral-400">
        <p>
          *Números e seleção de prêmios ilustrativos, a confirmar com dados
          oficiais. Preços placeholder: 12x {anual.parcela} no 1º ano, depois{" "}
          {anual.cheio}/ano.
        </p>
        <p className="mt-2">
          {LEGAL.lgpd} · {LEGAL.naoCobramos}
        </p>
      </footer>
    </main>
  );
}
