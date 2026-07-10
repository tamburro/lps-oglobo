"use client";

import { useEffect, useRef, useState } from "react";
import { OFERTAS, LEGAL } from "@/lib/offers";
import { track } from "@/lib/track";

const LP = "oferta-anual";
const VARIANT = "A"; // A: "Garantir R$ 9,90/mês" · B (sugerida p/ teste): "Assinar por R$ 9,90/mês"

/** Fim da oferta: domingo desta semana, 23h59 (countdown honesto, reancora toda semana). */
function fimDaOferta(): Date {
  const agora = new Date();
  const fim = new Date(agora);
  fim.setDate(agora.getDate() + ((7 - agora.getDay()) % 7));
  fim.setHours(23, 59, 59, 999);
  if (fim.getTime() - agora.getTime() < 60_000) fim.setDate(fim.getDate() + 7);
  return fim;
}

function useCountdown() {
  const [restante, setRestante] = useState<{
    d: number;
    h: number;
    m: number;
    s: number;
  } | null>(null);

  useEffect(() => {
    const alvo = fimDaOferta().getTime();
    const tick = () => {
      const diff = Math.max(0, alvo - Date.now());
      setRestante({
        d: Math.floor(diff / 86_400_000),
        h: Math.floor(diff / 3_600_000) % 24,
        m: Math.floor(diff / 60_000) % 60,
        s: Math.floor(diff / 1_000) % 60,
      });
    };
    tick();
    const id = setInterval(tick, 1_000);
    return () => clearInterval(id);
  }, []);

  return restante;
}

function Countdown({ compacto = false }: { compacto?: boolean }) {
  const r = useCountdown();
  const celula = (valor: number, rotulo: string) => (
    <span className="flex flex-col items-center" key={rotulo}>
      <span
        className={`tabular-nums font-semibold text-amber-300 ${
          compacto ? "text-base" : "text-2xl md:text-3xl"
        }`}
      >
        {String(valor).padStart(2, "0")}
      </span>
      <span
        className={`uppercase tracking-widest text-slate-400 ${
          compacto ? "text-[8px]" : "text-[10px]"
        }`}
      >
        {rotulo}
      </span>
    </span>
  );

  return (
    <div
      className={`flex items-start justify-center gap-3 ${
        compacto ? "gap-2" : "md:gap-5"
      }`}
      role="timer"
      aria-label="Tempo restante da oferta"
    >
      {r ? (
        <>
          {celula(r.d, "dias")}
          {celula(r.h, "horas")}
          {celula(r.m, "min")}
          {celula(r.s, "seg")}
        </>
      ) : (
        <>
          {celula(0, "dias")}
          {celula(0, "horas")}
          {celula(0, "min")}
          {celula(0, "seg")}
        </>
      )}
    </div>
  );
}

function CtaButton({
  position,
  children,
}: {
  position: string;
  children: string;
}) {
  return (
    <button
      type="button"
      data-variant={VARIANT}
      onClick={() => {
        track("cta_click", { lp: LP, variant: VARIANT, cta: children, position });
        const dlg = document.getElementById(
          "checkout-placeholder"
        ) as HTMLDialogElement | null;
        dlg?.showModal();
        track("micro_conversion", { lp: LP, action: "checkout_open", position });
      }}
      className="group relative w-full max-w-md overflow-hidden rounded-md bg-gradient-to-b from-amber-300 to-amber-500 px-8 py-4 text-base font-bold uppercase tracking-wide text-slate-950 shadow-[0_8px_30px_rgba(251,191,36,0.35)] transition-transform active:scale-[0.98] md:text-lg"
    >
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
    </button>
  );
}

function ProvaSocial() {
  return (
    <p className="mx-auto flex max-w-sm items-center justify-center gap-2.5 text-center text-sm text-slate-300">
      <span aria-hidden className="flex -space-x-1.5">
        {[11, 12, 13].map((seed) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={seed}
            src={`https://picsum.photos/seed/oglobo-leitor-${seed}/48/48`}
            alt=""
            width={24}
            height={24}
            loading="lazy"
            className="h-6 w-6 rounded-full border border-slate-700 bg-slate-700 object-cover"
          />
        ))}
      </span>
      <span>
        Mais de{" "}
        <strong className="text-amber-300">400 mil assinantes digitais</strong>{" "}
        já leem sem limites*
      </span>
    </p>
  );
}

const anual = OFERTAS.digitalAnual;

export default function LandingOfertaAnual() {
  const viewed = useRef(false);
  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    track("lp_view", { lp: LP, variant: VARIANT });
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 font-[family-name:var(--font-body)] text-slate-100 [background-image:radial-gradient(ellipse_at_top,rgba(30,58,138,0.35),transparent_60%)]">
      {/* Faixa de urgência */}
      <div className="sticky top-0 z-40 border-b border-amber-500/20 bg-slate-950/90 px-4 py-2.5 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-center gap-4 text-xs md:text-sm">
          <span className="hidden text-slate-300 sm:block">
            A oferta desta semana termina em
          </span>
          <span className="text-slate-300 sm:hidden">Termina em</span>
          <Countdown compacto />
        </div>
      </div>

      {/* Hero */}
      <section className="relative px-5 pb-16 pt-14 text-center md:pb-24 md:pt-20">
        <div className="mx-auto max-w-3xl">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.35em] text-amber-400 [animation:fade-up_0.6s_ease_both]">
            O GLOBO · Assinatura Digital Anual
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.08] [animation:fade-up_0.6s_0.1s_ease_both] md:text-6xl">
            Um ano inteiro de O&nbsp;GLOBO por menos de{" "}
            <em className="not-italic text-amber-300">34 centavos por dia</em>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-300 [animation:fade-up_0.6s_0.2s_ease_both] md:text-lg">
            Acesso ilimitado ao site, ao app e a tudo que só assinante lê — e
            você pode cancelar quando quiser, sem multa.
          </p>

          {/* Bloco de ancoragem */}
          <div className="mx-auto mt-10 max-w-md rounded-2xl border border-amber-500/25 bg-slate-900/70 p-7 shadow-2xl [animation:fade-up_0.6s_0.3s_ease_both]">
            <p className="text-sm text-slate-400">
              De{" "}
              <s className="decoration-red-400/80 decoration-2">
                {anual.cheio}
              </s>{" "}
              por ano, por
            </p>
            <p className="mt-1 flex items-baseline justify-center gap-2">
              <span className="text-sm font-medium text-slate-300">12x</span>
              <span className="font-[family-name:var(--font-display)] text-6xl font-bold tracking-tight text-amber-300 md:text-7xl">
                {anual.parcela.replace("R$ ", "R$")}
              </span>
              <span className="text-sm text-slate-400">/mês</span>
            </p>
            <p className="mt-2 text-xs text-slate-400">
              {anual.ano1} no 1º ano · você economiza {anual.economiaAno1}
            </p>
            <span className="mt-4 inline-block rounded-full bg-red-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-300">
              {anual.descontoPct}% de desconto só nesta semana
            </span>
          </div>

          <div className="mt-8 flex flex-col items-center gap-4 [animation:fade-up_0.6s_0.4s_ease_both]">
            <ProvaSocial />
            <CtaButton position="hero">Garantir R$ 9,90/mês</CtaButton>
            <p className="text-xs text-slate-400">
              {LEGAL.cancelamento} · {LEGAL.naoCobramos}
            </p>
          </div>
        </div>
      </section>

      {/* O que está incluído */}
      <section className="border-t border-slate-800/60 bg-slate-950/60 px-5 py-16 md:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center font-[family-name:var(--font-display)] text-2xl font-bold md:text-3xl">
            Tudo isto pelo preço de um café por semana
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {[
              ["Acesso ilimitado", "Todas as reportagens no site e no app, sem paywall."],
              ["O GLOBO Mais", "A edição vespertina exclusiva para assinantes."],
              ["Colunistas premium", "Análises e opinião que não saem de graça."],
              ["Edição do dia digital", "O jornal impresso, folheável no app."],
              ["Newsletters exclusivas", "O essencial do dia direto no seu e-mail."],
              ["Acervo O GLOBO", "Mais de 90 anos de história pesquisáveis."],
            ].map(([titulo, desc]) => (
              <li
                key={titulo}
                className="flex gap-3 rounded-lg border border-slate-800 bg-slate-900/50 p-4"
              >
                <span
                  aria-hidden
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-xs text-amber-300"
                >
                  ✓
                </span>
                <div>
                  <p className="font-semibold text-slate-100">{titulo}</p>
                  <p className="mt-0.5 text-sm text-slate-400">{desc}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* Comparação de custo diário */}
          <div className="mt-12 rounded-xl border border-slate-800 bg-slate-900/40 p-6 text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">
              Fazendo as contas
            </p>
            <div className="mt-4 grid gap-6 sm:grid-cols-3">
              {[
                ["R$ 0,33", "por dia no 1º ano"],
                ["R$ 2,28", "por semana — menos que um cafezinho"],
                ["R$ 360", "de economia frente ao preço cheio"],
              ].map(([v, l]) => (
                <div key={l}>
                  <p className="font-[family-name:var(--font-display)] text-3xl font-bold text-amber-300">
                    {v}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="px-5 py-16 text-center md:py-24">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold md:text-4xl">
            O preço volta para{" "}
            <span className="text-red-300">{anual.cheio}</span> quando o
            relógio zerar
          </h2>
          <div className="mt-8">
            <Countdown />
          </div>
          <div className="mt-10 flex flex-col items-center gap-4">
            <CtaButton position="final">Garantir R$ 9,90/mês</CtaButton>
            <ProvaSocial />
          </div>
        </div>
      </section>

      {/* Checkout placeholder */}
      <dialog
        id="checkout-placeholder"
        className="m-auto w-[min(92vw,26rem)] rounded-xl border border-slate-700 bg-slate-900 p-8 text-center text-slate-100 backdrop:bg-slate-950/80"
      >
        <p className="font-[family-name:var(--font-display)] text-xl font-bold">
          Próximo passo: checkout seguro
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          Neste protótipo o fluxo termina aqui. Em produção, este clique levaria
          ao checkout com o mínimo de campos — pagamento só depois do
          compromisso.
        </p>
        <p className="mt-4 text-xs text-slate-500">{LEGAL.seguranca}</p>
        <form method="dialog" className="mt-6">
          <button className="rounded-md border border-slate-600 px-5 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800">
            Voltar
          </button>
        </form>
      </dialog>

      <footer className="border-t border-slate-900 px-5 py-8 text-center text-[11px] leading-relaxed text-slate-500">
        <p>
          *Número de assinantes ilustrativo, a confirmar. Preços promocionais
          válidos para novos assinantes no 1º ano; após 12 meses, renovação por{" "}
          {anual.cheio}/ano. Valores placeholder sujeitos a confirmação.
        </p>
        <p className="mt-2">
          {LEGAL.lgpd} · {LEGAL.naoCobramos}
        </p>
      </footer>
    </main>
  );
}
