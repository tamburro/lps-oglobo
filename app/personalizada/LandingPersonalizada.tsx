"use client";

import { useEffect, useRef, useState } from "react";
import { OFERTAS, LEGAL } from "@/lib/offers";
import { track } from "@/lib/track";

const LP = "personalizada";
const VARIANT = "A"; // A: CTA adaptativo por interesse · B (sugerida): CTA fixo "Assinar O GLOBO"

const anual = OFERTAS.digitalAnual;

type Interesse = "economia" | "politica" | "rio" | "esportes" | "cultura";

const INTERESSES: Record<
  Interesse,
  {
    rotulo: string;
    emoji: string;
    cor: string; // classes do chip ativo
    anel: string; // cor de destaque de cards
    texto: string; // cor de texto de destaque
    barra: string; // gradiente do CTA
    promessa: string;
    itens: [string, string][];
  }
> = {
  economia: {
    rotulo: "Economia",
    emoji: "📈",
    cor: "border-emerald-600 bg-emerald-600 text-white",
    anel: "border-emerald-200 bg-emerald-50",
    texto: "text-emerald-700",
    barra: "from-emerald-600 to-teal-600",
    promessa: "decidir sobre seu dinheiro com o mesmo relatório que o mercado lê",
    itens: [
      ["Análise diária de mercado", "O fechamento e o que ele significa para juros, câmbio e a sua carteira."],
      ["Newsletter de investimentos", "Toda manhã, antes da abertura do pregão."],
      ["Colunistas de macroeconomia", "Quem explica o Banco Central sem economês."],
    ],
  },
  politica: {
    rotulo: "Política",
    emoji: "🏛️",
    cor: "border-indigo-600 bg-indigo-600 text-white",
    anel: "border-indigo-200 bg-indigo-50",
    texto: "text-indigo-700",
    barra: "from-indigo-600 to-violet-600",
    promessa: "entender Brasília antes de o grupo da família comentar errado",
    itens: [
      ["Bastidores de Brasília", "O que se negocia nos gabinetes antes de virar manchete."],
      ["Cobertura do Congresso em tempo real", "Votação a votação, com contexto."],
      ["Colunistas de política", "Análise de quem cobre o poder há décadas."],
    ],
  },
  rio: {
    rotulo: "Rio",
    emoji: "🌊",
    cor: "border-sky-600 bg-sky-600 text-white",
    anel: "border-sky-200 bg-sky-50",
    texto: "text-sky-700",
    barra: "from-sky-600 to-cyan-600",
    promessa: "viver a cidade com informação de quem anda nela",
    itens: [
      ["A cidade, bairro a bairro", "Trânsito, segurança, obras e o que muda na sua rua."],
      ["Guia de fim de semana", "O filtro do que vale sair de casa no Rio."],
      ["Serviço que funciona", "Praia, chuva, metrô: o essencial antes de sair."],
    ],
  },
  esportes: {
    rotulo: "Esportes",
    emoji: "⚽",
    cor: "border-orange-600 bg-orange-600 text-white",
    anel: "border-orange-200 bg-orange-50",
    texto: "text-orange-700",
    barra: "from-orange-600 to-amber-500",
    promessa: "acompanhar seu time com apuração, não com boato de rede social",
    itens: [
      ["Bastidores dos clubes", "Contratações e crises apuradas na fonte, não no vazamento."],
      ["Análise tática pós-jogo", "Por que seu time ganhou (ou perdeu), além do placar."],
      ["Cobertura olímpica e internacional", "O esporte além do futebol, o ano inteiro."],
    ],
  },
  cultura: {
    rotulo: "Cultura",
    emoji: "🎭",
    cor: "border-fuchsia-600 bg-fuchsia-600 text-white",
    anel: "border-fuchsia-200 bg-fuchsia-50",
    texto: "text-fuchsia-700",
    barra: "from-fuchsia-600 to-pink-600",
    promessa: "escolher filme, show e livro com crítica de verdade",
    itens: [
      ["Crítica antes da estreia", "Cinema, teatro e música avaliados por quem entende."],
      ["Agenda cultural curada", "O que vale seu fim de semana, sem caça-clique."],
      ["Entrevistas e perfis", "As conversas longas que não cabem em post."],
    ],
  },
};

const ORDEM: Interesse[] = ["economia", "politica", "rio", "esportes", "cultura"];

export default function LandingPersonalizada() {
  const viewed = useRef(false);
  const [sel, setSel] = useState<Interesse[]>([]);

  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    track("lp_view", { lp: LP, variant: VARIANT });
  }, []);

  const principal = sel[0] ? INTERESSES[sel[0]] : null;
  const ctaLabel = principal
    ? `Assinar meu O GLOBO de ${principal.rotulo}${
        sel.length > 1 ? ` +${sel.length - 1}` : ""
      }`
    : "Assinar O GLOBO";

  function toggle(i: Interesse) {
    setSel((atual) => {
      const jaTem = atual.includes(i);
      const prox = jaTem ? atual.filter((x) => x !== i) : [...atual, i];
      track("micro_conversion", {
        lp: LP,
        action: "interesse_toggle",
        interesse: i,
        ativo: !jaTem,
        selecionados: prox.length,
      });
      return prox;
    });
  }

  function abrirCheckout(position: string) {
    track("cta_click", {
      lp: LP,
      variant: VARIANT,
      cta: ctaLabel,
      position,
      interesses: sel.join(",") || "nenhum",
    });
    const dlg = document.getElementById(
      "personalizada-checkout"
    ) as HTMLDialogElement | null;
    dlg?.showModal();
  }

  return (
    <main className="min-h-screen bg-[#fafafa] font-[family-name:var(--font-sans)] text-neutral-900">
      {/* Hero + seletor */}
      <section className="px-5 pb-12 pt-16 text-center md:pt-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-neutral-400">
            O GLOBO · do seu jeito
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            Seu O GLOBO começa
            <br className="max-md:hidden" /> pelo que você{" "}
            <span className="whitespace-nowrap underline decoration-4 underline-offset-8">
              ama ler
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-neutral-500">
            Toque nos seus interesses e veja a assinatura se moldar a você —
            colunistas, newsletters e cobertura sob medida.
          </p>

          <div
            role="group"
            aria-label="Escolha seus interesses"
            className="mx-auto mt-9 flex max-w-xl flex-wrap justify-center gap-2.5"
          >
            {ORDEM.map((i) => {
              const it = INTERESSES[i];
              const ativo = sel.includes(i);
              return (
                <button
                  key={i}
                  type="button"
                  aria-pressed={ativo}
                  onClick={() => toggle(i)}
                  className={`rounded-full border-2 px-5 py-2.5 text-sm font-bold transition-all active:scale-95 ${
                    ativo
                      ? `${it.cor} shadow-md`
                      : "border-neutral-300 bg-white text-neutral-600 hover:border-neutral-500"
                  }`}
                >
                  <span aria-hidden className="mr-1.5">
                    {it.emoji}
                  </span>
                  {it.rotulo}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-neutral-400" aria-live="polite">
            {sel.length === 0
              ? "Escolha quantos quiser — dá para mudar depois."
              : `${sel.length} ${sel.length === 1 ? "interesse escolhido" : "interesses escolhidos"}. A página já é sua.`}
          </p>
        </div>
      </section>

      {/* Proposta de valor adaptativa */}
      <section className="px-5 pb-14" aria-live="polite">
        <div className="mx-auto max-w-4xl">
          {principal ? (
            <>
              <h2 className="text-center text-2xl font-bold tracking-tight md:text-3xl">
                Assinar, para você, é{" "}
                <span className={principal.texto}>{principal.promessa}</span>
              </h2>
              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {(sel.length > 1
                  ? sel.slice(0, 3).map((s) => {
                      const it = INTERESSES[s];
                      return { ...it, item: it.itens[0] };
                    })
                  : principal.itens.map((item) => ({
                      ...principal,
                      item,
                    }))
                ).map((bloco, idx) => (
                  <div
                    key={idx}
                    className={`rounded-2xl border-2 p-6 transition-colors ${bloco.anel}`}
                  >
                    <p className="text-2xl" aria-hidden>
                      {bloco.emoji}
                    </p>
                    <h3 className="mt-3 font-bold">{bloco.item[0]}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                      {bloco.item[1]}
                    </p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="mx-auto max-w-2xl rounded-2xl border-2 border-dashed border-neutral-300 p-10 text-center">
              <p className="text-lg font-bold text-neutral-500">
                👆 Sua página está esperando
              </p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                Escolha ao menos um interesse acima e este espaço mostra
                exatamente o que a assinatura entrega para você. (E tudo do
                resto do jornal continua incluído.)
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Tudo incluído */}
      <section className="border-y border-neutral-200 bg-white px-5 py-14">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold tracking-tight">
            Personalizado no destaque, completo no acesso
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-neutral-500">
            Seus interesses viram seu feed, suas newsletters e seus alertas —
            mas a assinatura é uma só e abre <strong>todo</strong> o O GLOBO:
            site e app ilimitados, O GLOBO Mais, acervo e todos os colunistas.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2 text-xs font-semibold text-neutral-600">
            {[
              "Site e app ilimitados",
              "O GLOBO Mais",
              "Todas as newsletters",
              "Todos os colunistas",
              "Acervo desde 1925",
            ].map((t) => (
              <span key={t} className="rounded-full bg-neutral-100 px-3.5 py-1.5">
                ✓ {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final adaptativo */}
      <section className="px-5 py-16 text-center md:py-24">
        <div className="mx-auto max-w-2xl">
          <p className="text-sm text-neutral-500">
            <strong>
              {sel.length > 0
                ? `Leitores de ${principal!.rotulo} estão entre os mais engajados do jornal*`
                : "+400 mil assinantes digitais*"}
            </strong>
          </p>
          <div className="mt-6 flex flex-col items-center gap-3">
            <button
              type="button"
              data-variant={VARIANT}
              data-interesses={sel.join(",")}
              onClick={() => abrirCheckout("final")}
              className={`w-full max-w-md rounded-2xl bg-gradient-to-r px-8 py-4 text-base font-bold text-white shadow-xl transition-transform hover:-translate-y-0.5 active:translate-y-0 ${
                principal ? principal.barra : "from-neutral-900 to-neutral-700"
              }`}
            >
              {ctaLabel} →
            </button>
            <p className="text-xs text-neutral-400">
              12x {anual.parcela} no 1º ano (de <s>{anual.cheio}</s>) ·{" "}
              {LEGAL.cancelamento.toLowerCase()}
            </p>
          </div>
        </div>
      </section>

      <dialog
        id="personalizada-checkout"
        className="m-auto w-[min(92vw,26rem)] rounded-2xl border border-neutral-200 bg-white p-8 text-center backdrop:bg-neutral-900/60"
      >
        <p className="text-xl font-bold">Próximo passo: checkout</p>
        <p className="mt-3 text-sm leading-relaxed text-neutral-600">
          Protótipo — em produção, os interesses escolhidos (
          {sel.length ? sel.map((s) => INTERESSES[s].rotulo).join(", ") : "nenhum"}
          ) seguiriam junto para personalizar o onboarding pós-compra.
        </p>
        <form method="dialog" className="mt-6">
          <button className="rounded-xl border border-neutral-300 px-5 py-2 text-sm font-semibold text-neutral-700 hover:bg-neutral-100">
            Voltar
          </button>
        </form>
      </dialog>

      <footer className="px-5 pb-10 text-center text-[11px] leading-relaxed text-neutral-400">
        <p>
          *Métricas ilustrativas, a confirmar. Preços placeholder: 12x{" "}
          {anual.parcela} no 1º ano, depois {anual.cheio}/ano. {LEGAL.lgpd} ·{" "}
          {LEGAL.naoCobramos}
        </p>
      </footer>
    </main>
  );
}
