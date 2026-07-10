"use client";

import { useEffect, useRef, useState } from "react";
import { OFERTAS, LEGAL } from "@/lib/offers";
import { track } from "@/lib/track";

const LP = "planos";
const VARIANT = "A"; // A: anual pré-selecionado · B (sugerida): mensal pré-selecionado

const { digitalMensal, digitalAnual, impresso7d } = OFERTAS;

type Ciclo = "mensal" | "anual";

type Plano = {
  id: string;
  nome: string;
  destaque: boolean;
  precoPorCiclo: Record<Ciclo, { valor: string; sufixo: string; nota: string }>;
  cta: string;
  beneficios: string[];
};

const PLANOS: Plano[] = [
  {
    id: "digital-mensal",
    nome: "Digital Mensal",
    destaque: false,
    precoPorCiclo: {
      mensal: {
        valor: "R$ 0",
        sufixo: "por 60 dias",
        nota: `depois ${digitalMensal.depois}/mês, sem fidelidade`,
      },
      anual: {
        valor: "R$ 0",
        sufixo: "por 60 dias",
        nota: `depois ${digitalMensal.depois}/mês — no anual sai bem mais barato`,
      },
    },
    cta: "Começar grátis",
    beneficios: [
      "Site e app ilimitados",
      "O GLOBO Mais (edição vespertina)",
      "Newsletters exclusivas",
    ],
  },
  {
    id: "digital-anual",
    nome: "Digital Anual",
    destaque: true,
    precoPorCiclo: {
      mensal: {
        valor: digitalAnual.parcela,
        sufixo: "/mês em 12x",
        nota: `${digitalAnual.ano1} no 1º ano · de ${digitalAnual.cheio}`,
      },
      anual: {
        valor: digitalAnual.ano1,
        sufixo: "no 1º ano",
        nota: `equivale a ${digitalAnual.parcela}/mês · de ${digitalAnual.cheio}`,
      },
    },
    cta: "Assinar Digital Anual",
    beneficios: [
      "Tudo do Digital Mensal",
      "Preço travado por 12 meses",
      "75% mais barato que o mensal cheio",
      "Acervo O GLOBO desde 1925",
    ],
  },
  {
    id: "impresso-7d",
    nome: "Impresso 7 dias",
    destaque: false,
    precoPorCiclo: {
      mensal: {
        valor: impresso7d.promo,
        sufixo: "/mês",
        nota: `nos ${impresso7d.promoMeses} primeiros meses · depois ${impresso7d.depois}/mês`,
      },
      anual: {
        valor: impresso7d.promo,
        sufixo: "/mês",
        nota: `nos ${impresso7d.promoMeses} primeiros meses · depois ${impresso7d.depois}/mês`,
      },
    },
    cta: "Assinar Impresso",
    beneficios: [
      "Jornal em casa, 7 dias por semana",
      "Digital completo incluído",
      "Cadernos de fim de semana",
      "Disponível em RJ, SP, MG e ES",
    ],
  },
];

const COMPARATIVO: { recurso: string; tem: [boolean, boolean, boolean] }[] = [
  { recurso: "Site e app ilimitados", tem: [true, true, true] },
  { recurso: "O GLOBO Mais (vespertino)", tem: [true, true, true] },
  { recurso: "Newsletters exclusivas", tem: [true, true, true] },
  { recurso: "Edição do dia no app", tem: [false, true, true] },
  { recurso: "Acervo desde 1925", tem: [false, true, true] },
  { recurso: "Preço travado por 12 meses", tem: [false, true, false] },
  { recurso: "Jornal impresso na sua porta", tem: [false, false, true] },
  { recurso: "Cadernos e revistas de fim de semana", tem: [false, false, true] },
];

export default function LandingPlanos() {
  const viewed = useRef(false);
  const [ciclo, setCiclo] = useState<Ciclo>("anual");
  const [planoDlg, setPlanoDlg] = useState<Plano | null>(null);

  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    track("lp_view", { lp: LP, variant: VARIANT });
  }, []);

  function escolher(plano: Plano, position: string) {
    track("cta_click", {
      lp: LP,
      variant: VARIANT,
      cta: plano.cta,
      plano: plano.id,
      ciclo,
      position,
    });
    setPlanoDlg(plano);
    (
      document.getElementById("planos-checkout") as HTMLDialogElement | null
    )?.showModal();
  }

  return (
    <main className="min-h-screen bg-slate-50 font-[family-name:var(--font-sans)] text-slate-900">
      {/* Hero enxuto */}
      <section className="px-5 pb-10 pt-16 text-center md:pt-20">
        <div className="mx-auto max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-700">
            O GLOBO · planos e preços
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
            Três planos. Uma decisão de 1 minuto.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-slate-500">
            Sem pegadinha: preços promocionais e o que acontece depois deles,
            lado a lado. A maioria escolhe o anual — e economiza{" "}
            {digitalAnual.economiaAno1} no primeiro ano.
          </p>

          {/* Toggle */}
          <div className="mt-8 inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm">
            {(["mensal", "anual"] as Ciclo[]).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={ciclo === c}
                onClick={() => {
                  setCiclo(c);
                  track("micro_conversion", {
                    lp: LP,
                    action: "toggle_ciclo",
                    ciclo: c,
                  });
                }}
                className={`rounded-full px-6 py-2 text-sm font-bold transition-colors ${
                  ciclo === c
                    ? "bg-blue-700 text-white shadow"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {c === "mensal" ? "Ver por mês" : "Ver por ano"}
                {c === "anual" && (
                  <span
                    className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] ${
                      ciclo === "anual"
                        ? "bg-white/20"
                        : "bg-emerald-100 text-emerald-700"
                    }`}
                  >
                    −75%
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="px-5 pb-14">
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
          {PLANOS.map((p) => {
            const preco = p.precoPorCiclo[ciclo];
            return (
              <article
                key={p.id}
                className={`relative flex flex-col rounded-2xl border bg-white p-7 ${
                  p.destaque
                    ? "border-blue-700 shadow-xl shadow-blue-700/10 max-md:order-first max-md:mt-2 md:-mt-3 md:mb-3"
                    : "border-slate-200 shadow-sm"
                }`}
              >
                {p.destaque && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-blue-700 px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    Recomendado · melhor preço
                  </span>
                )}
                <h2 className="text-lg font-bold">{p.nome}</h2>
                <p className="mt-4 flex items-baseline gap-1.5">
                  <span
                    className={`text-4xl font-extrabold tracking-tight ${
                      p.destaque ? "text-blue-700" : ""
                    }`}
                  >
                    {preco.valor}
                  </span>
                  <span className="text-sm text-slate-500">{preco.sufixo}</span>
                </p>
                <p className="mt-1.5 min-h-[2.5rem] text-xs leading-relaxed text-slate-500">
                  {preco.nota}
                </p>
                <ul className="mt-5 flex-1 space-y-2.5 text-sm">
                  {p.beneficios.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span
                        aria-hidden
                        className={p.destaque ? "text-blue-700" : "text-emerald-600"}
                      >
                        ✓
                      </span>
                      <span className="text-slate-700">{b}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  data-variant={VARIANT}
                  data-plano={p.id}
                  onClick={() => escolher(p, "card")}
                  className={`mt-7 w-full rounded-xl px-5 py-3.5 text-sm font-bold transition-all active:scale-[0.98] ${
                    p.destaque
                      ? "bg-blue-700 text-white shadow-lg shadow-blue-700/25 hover:bg-blue-800"
                      : "border border-slate-300 text-slate-700 hover:border-slate-500"
                  }`}
                >
                  {p.cta}
                </button>
                {p.destaque && (
                  <p className="mt-3 text-center text-[11px] text-slate-400">
                    Escolhido por 7 em cada 10 novos assinantes*
                  </p>
                )}
              </article>
            );
          })}
        </div>
        <p className="mt-6 text-center text-xs text-slate-400">
          Todos os planos: {LEGAL.cancelamento.toLowerCase()} ·{" "}
          {LEGAL.naoCobramos}
        </p>
      </section>

      {/* Tabela comparativa */}
      <section className="border-t border-slate-200 bg-white px-5 py-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-2xl font-bold tracking-tight">
            Compare tim-tim por tim-tim
          </h2>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-sm">
              <thead>
                <tr className="border-b-2 border-slate-200 text-left">
                  <th className="py-3 pr-4 font-semibold text-slate-500">
                    O que está incluído
                  </th>
                  {PLANOS.map((p) => (
                    <th
                      key={p.id}
                      className={`px-3 py-3 text-center font-bold ${
                        p.destaque ? "text-blue-700" : ""
                      }`}
                    >
                      {p.nome}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARATIVO.map((linha) => (
                  <tr key={linha.recurso} className="border-b border-slate-100">
                    <td className="py-3 pr-4 text-slate-700">{linha.recurso}</td>
                    {linha.tem.map((tem, i) => (
                      <td
                        key={i}
                        className={`px-3 py-3 text-center ${
                          PLANOS[i].destaque ? "bg-blue-50/60" : ""
                        }`}
                      >
                        {tem ? (
                          <span className="font-bold text-emerald-600">✓</span>
                        ) : (
                          <span className="text-slate-300">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td className="py-4 pr-4" />
                  {PLANOS.map((p) => (
                    <td key={p.id} className="px-3 py-4 text-center">
                      <button
                        type="button"
                        data-plano={p.id}
                        onClick={() => escolher(p, "tabela")}
                        className={`rounded-lg px-4 py-2 text-xs font-bold ${
                          p.destaque
                            ? "bg-blue-700 text-white hover:bg-blue-800"
                            : "border border-slate-300 text-slate-600 hover:border-slate-500"
                        }`}
                      >
                        {p.cta}
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Garantias */}
      <section className="px-5 py-12">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center text-xs font-semibold text-slate-500">
          <span>🔒 {LEGAL.seguranca}</span>
          <span>↩️ {LEGAL.cancelamento}</span>
          <span>📵 {LEGAL.naoCobramos}</span>
        </div>
      </section>

      <dialog
        id="planos-checkout"
        className="m-auto w-[min(92vw,26rem)] rounded-2xl border border-slate-200 bg-white p-8 text-center backdrop:bg-slate-900/60"
      >
        <p className="text-xl font-bold">
          {planoDlg ? planoDlg.nome : "Plano"} — próximo passo
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Protótipo — em produção, este clique abriria o checkout do plano
          escolhido no ciclo {ciclo}.
        </p>
        <form method="dialog" className="mt-6">
          <button className="rounded-xl border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">
            Voltar
          </button>
        </form>
      </dialog>

      <footer className="px-5 pb-10 text-center text-[11px] leading-relaxed text-slate-400">
        <p>
          *Proporção ilustrativa, a confirmar. Preços placeholder sujeitos a
          confirmação: Digital Mensal {digitalMensal.depois}/mês após 60 dias
          grátis; Digital Anual {digitalAnual.ano1} no 1º ano (12x{" "}
          {digitalAnual.parcela}), depois {digitalAnual.cheio}/ano; Impresso{" "}
          {impresso7d.promo}/mês por {impresso7d.promoMeses} meses, depois{" "}
          {impresso7d.depois}/mês. {LEGAL.lgpd}
        </p>
      </footer>
    </main>
  );
}
