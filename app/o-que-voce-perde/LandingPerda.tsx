"use client";

import { useEffect, useRef, useState } from "react";
import { OFERTAS, LEGAL } from "@/lib/offers";
import { track } from "@/lib/track";

const LP = "o-que-voce-perde";
const VARIANT = "A"; // A: "Parar de perder" · B (sugerida): "Quero saber o que perco"
const CTA_LABEL = "Parar de perder";

const anual = OFERTAS.digitalAnual;

/** Trecho tarjado: o leitor vê a forma da informação, não o conteúdo. */
function Tarja({ children }: { children: string }) {
  return (
    <span
      aria-label="trecho exclusivo para assinantes"
      className="mx-0.5 select-none rounded-[2px] bg-neutral-100 px-1 text-transparent"
    >
      {children}
    </span>
  );
}

const MANCHETES: {
  editoria: string;
  frag: (React.ReactNode | string)[];
}[] = [
  {
    editoria: "Exclusivo · Economia",
    frag: [
      "Documentos mostram que ",
      <Tarja key="a">o banco central avalia</Tarja>,
      " mudança que afeta ",
      <Tarja key="b">o seu financiamento</Tarja>,
      " já em agosto.",
    ],
  },
  {
    editoria: "Investigação · Política",
    frag: [
      "Planilhas obtidas pela reportagem revelam repasses de ",
      <Tarja key="a">R$ 000 milhões</Tarja>,
      " a ",
      <Tarja key="b">empresas ligadas a</Tarja>,
      " durante a campanha.",
    ],
  },
  {
    editoria: "Análise · Colunista",
    frag: [
      "O acordo anunciado ontem tem uma cláusula que ",
      <Tarja key="a">ninguém está comentando</Tarja>,
      " — e ela muda ",
      <Tarja key="b">o cenário para 2027</Tarja>,
      ".",
    ],
  },
  {
    editoria: "Rio · Serviço",
    frag: [
      "Prefeitura confirma que ",
      <Tarja key="a">a linha que você usa</Tarja>,
      " terá ",
      <Tarja key="b">novo esquema a partir de</Tarja>,
      " segunda-feira.",
    ],
  },
];

/** Contador de notícias publicadas desde a abertura da página (ritmo médio ilustrativo). */
function ContadorPerda() {
  const [publicadas, setPublicadas] = useState(0);
  useEffect(() => {
    // ~1 conteúdo novo a cada 45s (ritmo ilustrativo, declarado no rodapé)
    const id = setInterval(() => setPublicadas((n) => n + 1), 45_000);
    return () => clearInterval(id);
  }, []);
  return (
    <p className="font-[family-name:var(--font-mono)] text-xs text-neutral-500">
      Desde que você abriu esta página, a redação publicou{" "}
      <span className="text-red-500">
        {publicadas} {publicadas === 1 ? "novo conteúdo" : "novos conteúdos"}
      </span>
      .**
    </p>
  );
}

function Cta({ position }: { position: string }) {
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-neutral-400">
        +400 mil leitores* já resolveram isso
      </p>
      <button
        type="button"
        data-variant={VARIANT}
        onClick={() => {
          track("cta_click", { lp: LP, variant: VARIANT, cta: CTA_LABEL, position });
          const dlg = document.getElementById(
            "perda-checkout"
          ) as HTMLDialogElement | null;
          dlg?.showModal();
        }}
        className="group relative border border-red-600 bg-red-600 px-10 py-4 font-[family-name:var(--font-mono)] text-sm font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-transparent hover:text-red-500"
      >
        {CTA_LABEL} →
      </button>
      <p className="text-xs text-neutral-500">
        12x {anual.parcela} no 1º ano · {LEGAL.cancelamento.toLowerCase()}
      </p>
    </div>
  );
}

export default function LandingPerda() {
  const viewed = useRef(false);
  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    track("lp_view", { lp: LP, variant: VARIANT });
  }, []);

  return (
    <main className="min-h-screen bg-neutral-950 font-[family-name:var(--font-serif)] text-neutral-100">
      {/* Hero */}
      <section className="px-5 pb-16 pt-20 md:pt-28">
        <div className="mx-auto max-w-3xl">
          <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.35em] text-red-500">
            Enquanto você não assina
          </p>
          <h1 className="mt-6 text-4xl font-medium leading-[1.15] md:text-6xl">
            A notícia que muda o seu dia foi publicada.
            <br />
            <span className="text-neutral-500">Você não vai lê-la.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-neutral-400">
            Todos os dias, dezenas de reportagens exclusivas, investigações e
            análises circulam entre quem assina O GLOBO. Para todo o resto,
            elas simplesmente não existem. Esta página mostra a forma do que
            você perde — sem o conteúdo.
          </p>
          <div className="mt-10">
            <ContadorPerda />
          </div>
        </div>
      </section>

      {/* Manchetes tarjadas */}
      <section className="px-5 py-10 md:py-14" aria-label="Exemplos de conteúdo exclusivo, com trechos ocultos">
        <div className="mx-auto max-w-3xl space-y-4">
          {MANCHETES.map((m, i) => (
            <article
              key={i}
              className="border-l-2 border-red-600/70 bg-neutral-900/60 p-6"
            >
              <p className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-500">
                {m.editoria}
              </p>
              <p className="mt-2 text-xl leading-relaxed text-neutral-200 md:text-2xl">
                {m.frag}
              </p>
              <p className="mt-3 font-[family-name:var(--font-mono)] text-[11px] text-neutral-600">
                🔒 Trechos visíveis apenas para assinantes
              </p>
            </article>
          ))}
          <p className="pt-2 text-center font-[family-name:var(--font-mono)] text-[11px] text-neutral-600">
            Manchetes ilustrativas — em produção, este bloco puxa as exclusivas
            reais do dia via API.
          </p>
        </div>
      </section>

      {/* O custo de não saber */}
      <section className="border-y border-neutral-800 bg-neutral-900/40 px-5 py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-medium md:text-4xl">
            Não saber também tem preço.
            <br />
            <span className="text-neutral-500">Só que ninguém manda a fatura.</span>
          </h2>
          <dl className="mt-12 space-y-8">
            {[
              [
                "Você decide com informação de segunda mão",
                "A versão gratuita da notícia chega depois, resumida e sem o contexto que muda a conclusão.",
              ],
              [
                "Seu dinheiro reage ao mercado — atrasado",
                "Quem leu a análise às 7h da manhã ajustou a rota. Quem viu a manchete requentada à noite, não.",
              ],
              [
                "Você debate com a manchete, não com o fato",
                "Sem a reportagem inteira, sobra opinião alheia. E opinião alheia raramente joga a seu favor.",
              ],
            ].map(([titulo, desc]) => (
              <div key={titulo} className="flex gap-5">
                <span aria-hidden className="mt-2.5 h-px w-8 shrink-0 bg-red-600" />
                <div>
                  <dt className="text-xl font-medium text-neutral-100">
                    {titulo}
                  </dt>
                  <dd className="mt-2 leading-relaxed text-neutral-400">
                    {desc}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Manifesto */}
      <section className="px-5 py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.35em] text-neutral-500">
            Por que existe um preço
          </p>
          <p className="mt-8 text-2xl font-medium leading-normal md:text-3xl">
            Reportagem custa caro porque a verdade dá trabalho: meses de
            apuração, documentos, advogados, repórteres onde a notícia
            acontece. Quem paga essa conta é o assinante —{" "}
            <em className="text-red-400">e é por isso que ninguém mais manda
            no que a gente publica.</em>
          </p>
        </div>
      </section>

      {/* CTA final */}
      <section className="border-t border-neutral-800 px-5 py-16 text-center md:py-24">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-medium md:text-5xl">
            Amanhã, mais {""}
            <span className="border-b-2 border-red-600">dezenas de exclusivas</span>{" "}
            vão circular sem você.
          </h2>
          <p className="mt-4 text-neutral-400">
            Ou com você. Por menos de {anual.parcela} por mês no primeiro ano.
          </p>
          <div className="mt-12">
            <Cta position="final" />
          </div>
        </div>
      </section>

      <dialog
        id="perda-checkout"
        className="m-auto w-[min(92vw,26rem)] border border-neutral-700 bg-neutral-900 p-8 text-center text-neutral-100 backdrop:bg-black/85"
      >
        <p className="text-xl font-medium">Próximo passo: checkout</p>
        <p className="mt-3 font-[family-name:var(--font-mono)] text-xs leading-relaxed text-neutral-400">
          Protótipo — em produção, este clique abriria o checkout do Digital
          Anual (12x {anual.parcela} no 1º ano). {LEGAL.seguranca}
        </p>
        <form method="dialog" className="mt-6">
          <button className="border border-neutral-600 px-5 py-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-neutral-300 hover:border-neutral-400">
            Voltar
          </button>
        </form>
      </dialog>

      <footer className="px-5 pb-10 pt-4 text-center font-[family-name:var(--font-mono)] text-[10px] leading-relaxed text-neutral-600">
        <p>
          *Número ilustrativo, a confirmar. **Ritmo médio de publicação
          ilustrativo. Preços placeholder: 12x {anual.parcela} no 1º ano,
          depois {anual.cheio}/ano.
        </p>
        <p className="mt-2">
          {LEGAL.lgpd} · {LEGAL.naoCobramos}
        </p>
      </footer>
    </main>
  );
}
