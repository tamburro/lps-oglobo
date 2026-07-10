"use client";

import { useEffect, useRef, useState } from "react";
import { OFERTAS, LEGAL } from "@/lib/offers";
import { track } from "@/lib/track";

const LP = "teste-gratis";
const VARIANT = "A"; // A: "Começar 60 dias grátis" · B (sugerida): "Ler grátis por 60 dias"
const CTA_LABEL = "Começar 60 dias grátis";

const mensal = OFERTAS.digitalMensal;

function FormEmail({ position }: { position: string }) {
  const [email, setEmail] = useState("");
  const [enviado, setEnviado] = useState(false);
  const started = useRef(false);

  if (enviado) {
    return (
      <div
        className="w-full max-w-md rounded-3xl border border-emerald-200 bg-emerald-50 p-6 text-center"
        role="status"
      >
        <p className="text-2xl" aria-hidden>
          🎉
        </p>
        <p className="mt-2 font-bold text-emerald-900">
          Seus 60 dias começariam agora!
        </p>
        <p className="mt-1 text-sm leading-relaxed text-emerald-800">
          Neste protótipo o fluxo termina aqui. Em produção, você receberia um
          link mágico em <strong>{email}</strong> — sem senha, sem cartão neste
          passo.
        </p>
      </div>
    );
  }

  return (
    <form
      className="w-full max-w-md"
      onSubmit={(e) => {
        e.preventDefault();
        track("form_submit", { lp: LP, form: "email_trial", position });
        setEnviado(true);
      }}
    >
      <div className="flex flex-col gap-2 rounded-full border border-sky-200 bg-white p-1.5 shadow-lg shadow-sky-100 focus-within:border-sky-400 sm:flex-row">
        <label htmlFor={`email-${position}`} className="sr-only">
          Seu melhor e-mail
        </label>
        <input
          id={`email-${position}`}
          type="email"
          required
          autoComplete="email"
          placeholder="Seu melhor e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onFocus={() => {
            if (started.current) return;
            started.current = true;
            track("form_start", { lp: LP, form: "email_trial", position });
          }}
          className="w-full rounded-full bg-transparent px-5 py-3 text-[15px] text-slate-800 outline-none placeholder:text-slate-400"
        />
        <button
          type="submit"
          data-variant={VARIANT}
          onClick={() =>
            track("cta_click", {
              lp: LP,
              variant: VARIANT,
              cta: CTA_LABEL,
              position,
            })
          }
          className="shrink-0 rounded-full bg-sky-600 px-6 py-3 text-[15px] font-bold text-white transition-colors hover:bg-sky-700 active:scale-[0.98]"
        >
          {CTA_LABEL}
        </button>
      </div>
      <p className="mt-3 text-center text-xs text-slate-500">
        Só o e-mail. Nada de cartão de crédito agora. · {LEGAL.naoCobramos}
      </p>
    </form>
  );
}

function Estrelas() {
  return (
    <p className="mx-auto max-w-xs text-center text-sm text-slate-600 sm:max-w-none">
      <span aria-hidden className="tracking-tight text-amber-400">
        ★★★★★
      </span>{" "}
      <strong className="text-slate-800">4,8</strong> nas lojas de aplicativo*
      · app usado por{" "}
      <strong className="text-slate-800">milhões de leitores</strong>
    </p>
  );
}

const PASSOS = [
  {
    dia: "Hoje",
    titulo: "Você começa a ler. Só com o e-mail.",
    desc: "Acesso total ao site, ao app e ao O GLOBO Mais. Sem cartão neste passo.",
    cor: "bg-sky-500",
  },
  {
    dia: "Dia 53",
    titulo: "A gente avisa você, por escrito.",
    desc: "Uma semana antes do fim da cortesia, você recebe um e-mail claro. Nada de surpresa na fatura.",
    cor: "bg-amber-400",
  },
  {
    dia: "Dia 61",
    titulo: "Só continua se você quiser.",
    desc: `Se amar (a gente acha que vai), vira ${mensal.depois}/mês. Se não, é só não fazer nada.`,
    cor: "bg-emerald-500",
  },
];

const FAQS = [
  {
    q: "Preciso cadastrar cartão de crédito?",
    a: "Não neste passo. Para começar os 60 dias, só pedimos seu e-mail. Os dados de pagamento entram apenas se você decidir continuar depois da cortesia.",
  },
  {
    q: "E se eu esquecer de cancelar?",
    a: "A gente não deixa: você recebe um aviso por e-mail 7 dias antes do fim da cortesia. E cancelar leva menos de um minuto, direto na sua conta — sem telefone, sem retenção forçada.",
  },
  {
    q: "Quanto custa depois dos 60 dias?",
    a: `${mensal.depois} por mês, sem fidelidade. Você pode cancelar em qualquer mês.`,
  },
  {
    q: "O que está incluído na cortesia?",
    a: "Tudo. Reportagens ilimitadas no site e no app, O GLOBO Mais, newsletters e colunistas exclusivos. A cortesia é a experiência completa, não uma versão capada.",
  },
];

export default function LandingTesteGratis() {
  const viewed = useRef(false);
  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    track("lp_view", { lp: LP, variant: VARIANT });
  }, []);

  return (
    <main className="min-h-screen bg-[#f4faff] font-[family-name:var(--font-sans)] text-slate-900">
      {/* Hero */}
      <section className="relative overflow-hidden px-5 pb-20 pt-16 md:pt-24">
        {/* blobs decorativos */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-sky-200/60 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 top-40 h-96 w-96 rounded-full bg-indigo-200/50 blur-3xl"
        />
        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-sky-200 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
            60 dias por nossa conta
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl">
            Leia tudo por 60 dias.{" "}
            <span className="text-sky-600">De graça, de verdade.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
            Dois meses de acesso completo ao O GLOBO para decidir com calma se
            vale a pena. Sem compromisso, sem pegadinha, sem cartão de crédito
            para começar.
          </p>
          <div className="mt-9 flex flex-col items-center gap-5">
            <FormEmail position="hero" />
            <Estrelas />
          </div>
        </div>
      </section>

      {/* Como funciona — timeline */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-2xl font-bold tracking-tight md:text-3xl">
            Sem letra miúda: é assim que funciona
          </h2>
          <ol className="relative mt-12 space-y-10 before:absolute before:bottom-4 before:left-[19px] before:top-4 before:w-0.5 before:bg-slate-200 md:before:left-1/2 md:before:-translate-x-px">
            {PASSOS.map((p, i) => (
              <li key={p.dia} className="relative flex gap-5 md:gap-0">
                <span
                  className={`z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${p.cor} text-xs font-bold text-white shadow-md md:absolute md:left-1/2 md:-translate-x-1/2`}
                >
                  {i + 1}
                </span>
                <div
                  className={`rounded-2xl border border-slate-100 bg-white p-5 shadow-sm md:w-[calc(50%-3rem)] ${
                    i % 2 ? "md:ml-auto" : ""
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-600">
                    {p.dia}
                  </p>
                  <p className="mt-1 font-bold">{p.titulo}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {p.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Reversão de risco */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-2xl font-bold tracking-tight md:text-3xl">
            O risco é todo nosso
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              [
                "🔓",
                "Cancele em 2 cliques",
                "Direto na sua conta, sem ligar para ninguém e sem fila de retenção.",
              ],
              [
                "📬",
                "Aviso antes de cobrar",
                "E-mail 7 dias antes do fim da cortesia. Surpresa na fatura, jamais.",
              ],
              [
                "🛡️",
                "Seus dados protegidos",
                "Tratamento conforme a LGPD. E O GLOBO não cobra por telefone.",
              ],
            ].map(([emoji, titulo, desc]) => (
              <div
                key={titulo}
                className="rounded-3xl border border-slate-100 bg-[#f8fbff] p-6 text-center"
              >
                <p className="text-3xl" aria-hidden>
                  {emoji}
                </p>
                <p className="mt-3 font-bold">{titulo}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-center text-2xl font-bold tracking-tight md:text-3xl">
            O que todo mundo pergunta
          </h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-slate-200 bg-white px-5 py-4 open:shadow-sm"
                onToggle={(e) => {
                  if ((e.target as HTMLDetailsElement).open)
                    track("micro_conversion", {
                      lp: LP,
                      action: "faq_open",
                      question: f.q,
                    });
                }}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden
                    className="text-sky-500 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="px-5 pb-20 pt-4 md:pb-28">
        <div className="mx-auto max-w-2xl rounded-[2.5rem] bg-gradient-to-br from-sky-600 to-indigo-600 px-6 py-12 text-center text-white md:px-12">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            60 dias para ler tudo.
            <br />
            Zero motivos para não tentar.
          </h2>
          <p className="mt-3 text-sm text-sky-100">
            Se não for para você, é só deixar expirar. Sem cobrança, sem
            constrangimento.
          </p>
          <div className="mt-8 flex justify-center">
            <FormEmail position="final" />
          </div>
        </div>
      </section>

      <footer className="px-5 pb-10 text-center text-[11px] leading-relaxed text-slate-400">
        <p>
          *Nota das lojas ilustrativa, a confirmar. Após a cortesia de{" "}
          {mensal.cortesiaDias} dias, o plano Digital Mensal custa{" "}
          {mensal.depois}/mês (valor placeholder). {LEGAL.lgpd}
        </p>
      </footer>
    </main>
  );
}
