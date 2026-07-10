"use client";

import { useEffect, useRef, useState } from "react";
import { OFERTAS, LEGAL } from "@/lib/offers";
import { track } from "@/lib/track";

const LP = "habito-diario";
const VARIANT = "A"; // A: "Começar meu dia informado" · B (sugerida): "Criar meu hábito"
const CTA_LABEL = "Começar meu dia informado";

const mensal = OFERTAS.digitalMensal;

type Momento = {
  hora: string;
  periodo: "manha" | "dia" | "noite";
  produto: string;
  titulo: string;
  desc: string;
  icone: string;
};

const MOMENTOS: Momento[] = [
  {
    hora: "06h10",
    periodo: "manha",
    produto: "Newsletter da manhã",
    titulo: "O dia chega resumido, antes do café",
    desc: "As 8 notícias que importam, escolhidas pela redação, em 5 minutos de leitura no seu e-mail.",
    icone: "☕",
  },
  {
    hora: "07h40",
    periodo: "manha",
    produto: "Podcast diário",
    titulo: "O trajeto vira aula de contexto",
    desc: "Um tema do dia, destrinchado em ~25 minutos com quem apurou. Aperte o play e chegue entendendo.",
    icone: "🎧",
  },
  {
    hora: "12h30",
    periodo: "dia",
    produto: "App O GLOBO",
    titulo: "O almoço com o país em tempo real",
    desc: "Cobertura ao vivo, alertas do que mexe com você e a análise que o grupo do trabalho ainda não viu.",
    icone: "📱",
  },
  {
    hora: "18h30",
    periodo: "noite",
    produto: "O GLOBO Mais",
    titulo: "A edição do fim de tarde, para descomprimir",
    desc: "Uma edição vespertina exclusiva, em formato de revista digital: menos correria, mais profundidade.",
    icone: "🌆",
  },
  {
    hora: "22h00",
    periodo: "noite",
    produto: "Colunistas",
    titulo: "A última palavra antes de dormir",
    desc: "Opinião e análise de quem acompanha o tema há décadas. Você fecha o dia com repertório, não com ansiedade.",
    icone: "🌙",
  },
];

const FUNDO: Record<Momento["periodo"], string> = {
  manha: "from-amber-100 via-orange-50 to-[#fdf9f0]",
  dia: "from-sky-100 via-[#fdf9f0] to-[#fdf9f0]",
  noite: "from-indigo-200 via-violet-100 to-[#fdf9f0]",
};

function Cta({ position }: { position: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-stone-600">
        Quem assina abre o app <strong>9x por dia</strong>, em média*
      </p>
      <button
        type="button"
        data-variant={VARIANT}
        onClick={() => {
          track("cta_click", { lp: LP, variant: VARIANT, cta: CTA_LABEL, position });
          const dlg = document.getElementById(
            "habito-checkout"
          ) as HTMLDialogElement | null;
          dlg?.showModal();
        }}
        className="rounded-2xl bg-stone-900 px-9 py-4 text-base font-bold text-amber-50 shadow-[0_10px_30px_rgba(41,37,36,0.25)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
      >
        {CTA_LABEL} →
      </button>
      <p className="text-xs text-stone-500">
        {mensal.cortesiaDias} dias grátis, depois {mensal.depois}/mês ·{" "}
        {LEGAL.cancelamento.toLowerCase()}
      </p>
    </div>
  );
}

export default function LandingHabito() {
  const viewed = useRef(false);
  const [ativo, setAtivo] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    if (!viewed.current) {
      viewed.current = true;
      track("lp_view", { lp: LP, variant: VARIANT });
    }
    const vistos = new Set<number>();
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const idx = Number((e.target as HTMLElement).dataset.idx);
          setAtivo(idx);
          if (!vistos.has(idx)) {
            vistos.add(idx);
            track("micro_conversion", {
              lp: LP,
              action: "momento_view",
              momento: MOMENTOS[idx].hora,
            });
          }
        }
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );
    refs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const periodo = MOMENTOS[ativo].periodo;

  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#fdf9f0] font-[family-name:var(--font-sans)] text-stone-900">
      {/* camadas de céu: crossfade entre manhã, dia e noite */}
      {(Object.keys(FUNDO) as (keyof typeof FUNDO)[]).map((p) => (
        <div
          key={p}
          aria-hidden
          className={`pointer-events-none fixed inset-0 bg-gradient-to-b transition-opacity duration-1000 ${FUNDO[p]} ${
            periodo === p ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div className="relative">
        {/* Hero */}
        <section className="px-5 pb-14 pt-16 text-center md:pt-24">
          <div className="mx-auto max-w-3xl">
            <span className="inline-block rounded-full bg-stone-900 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-50">
              Mais que notícia, um hábito
            </span>
            <h1 className="mt-7 text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl">
              Um jornal que acompanha
              <br />
              <span className="text-orange-600">o seu dia inteiro</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-stone-600 md:text-lg">
              Newsletter no café, podcast no trajeto, app no almoço, revista
              digital à noite. Uma assinatura, cinco hábitos — role para viver
              um dia com O GLOBO.
            </p>
            <p className="mt-10 animate-bounce text-2xl" aria-hidden>
              ↓
            </p>
          </div>
        </section>

        {/* Relógio fixo */}
        <div className="sticky top-4 z-30 flex justify-center px-5">
          <div className="flex items-center gap-3 rounded-full border border-stone-200 bg-white/90 px-5 py-2 shadow-lg backdrop-blur">
            <span className="text-lg" aria-hidden>
              {MOMENTOS[ativo].icone}
            </span>
            <span className="font-mono text-sm font-bold tabular-nums">
              {MOMENTOS[ativo].hora}
            </span>
            <span className="hidden text-xs text-stone-500 sm:block">
              {MOMENTOS[ativo].produto}
            </span>
          </div>
        </div>

        {/* Timeline do dia */}
        <section aria-label="Um dia com O GLOBO">
          <ol className="mx-auto max-w-2xl space-y-[38vh] px-5 pb-[30vh] pt-[16vh]">
            {MOMENTOS.map((m, i) => (
              <li
                key={m.hora}
                data-idx={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                className={`rounded-3xl border bg-white/85 p-8 shadow-xl backdrop-blur transition-all duration-500 md:p-10 ${
                  ativo === i
                    ? "scale-100 border-stone-300 opacity-100"
                    : "scale-[0.97] border-transparent opacity-50"
                }`}
              >
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                  <span className="text-base" aria-hidden>
                    {m.icone}
                  </span>
                  {m.hora} · {m.produto}
                </p>
                <h2 className="mt-3 text-2xl font-bold leading-snug md:text-3xl">
                  {m.titulo}
                </h2>
                <p className="mt-3 leading-relaxed text-stone-600">{m.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Conta do hábito */}
        <section className="relative px-5 py-16 md:py-20">
          <div className="mx-auto max-w-3xl rounded-[2rem] border border-stone-200 bg-white p-8 text-center shadow-xl md:p-12">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              O dia inteiro por{" "}
              <span className="text-orange-600">R$ 1,33</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-stone-600">
              É o plano Digital Mensal: {mensal.depois} por mês depois de{" "}
              {mensal.cortesiaDias} dias grátis. Cinco produtos, um preço menor
              que o café que acompanha a newsletter.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 text-left sm:grid-cols-5">
              {MOMENTOS.map((m) => (
                <div
                  key={m.produto}
                  className="rounded-xl bg-stone-50 p-3 text-center"
                >
                  <p className="text-xl" aria-hidden>
                    {m.icone}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold leading-tight text-stone-700">
                    {m.produto}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <Cta position="final" />
            </div>
          </div>
        </section>

        <dialog
          id="habito-checkout"
          className="m-auto w-[min(92vw,26rem)] rounded-3xl border border-stone-200 bg-white p-8 text-center backdrop:bg-stone-900/60"
        >
          <p className="text-xl font-bold">Próximo passo: seus 60 dias</p>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">
            Protótipo — em produção, este clique iniciaria a cortesia de{" "}
            {mensal.cortesiaDias} dias do Digital Mensal (depois,{" "}
            {mensal.depois}/mês).
          </p>
          <form method="dialog" className="mt-6">
            <button className="rounded-xl border border-stone-300 px-5 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-100">
              Voltar
            </button>
          </form>
        </dialog>

        <footer className="relative px-5 pb-10 text-center text-[11px] leading-relaxed text-stone-500">
          <p>
            *Métrica de uso ilustrativa, a confirmar. R$ 1,33/dia ={" "}
            {mensal.depois}/mês ÷ 30. Preços placeholder. {LEGAL.lgpd} ·{" "}
            {LEGAL.naoCobramos}
          </p>
        </footer>
      </div>
    </main>
  );
}
