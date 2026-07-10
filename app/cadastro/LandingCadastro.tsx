"use client";

import { useEffect, useRef, useState } from "react";
import { OFERTAS, LEGAL } from "@/lib/offers";
import { track } from "@/lib/track";

const LP = "cadastro";
const VARIANT = "A"; // A: "Ler a reportagem grátis" · B (sugerida): "Desbloquear com meu e-mail"
const CTA_WALL = "Ler a reportagem grátis";
const CTA_NUDGE = "Assinar com 75% off";

const anual = OFERTAS.digitalAnual;

const PARAGRAFOS_LIVRES = [
  "Às 11h47 de uma terça-feira de janeiro, o termômetro da estação do Riocentro marcou 43,8°C — e, pela primeira vez, uma cidade brasileira acionou oficialmente o protocolo de calor nível 4. O que quase ninguém percebeu é que, naquele momento, começava também um experimento silencioso: o Rio passou a testar um novo desenho de horários para a própria cidade.",
  "Escolas antecipando a entrada para 6h30. Obras públicas paradas entre 11h e 16h. O comércio de rua negociando abrir mais tarde e fechar mais tarde. Nas planilhas da prefeitura, o plano tem um nome burocrático — Matriz de Adaptação Térmica — mas o que ele propõe é radical: reorganizar a rotina de 6 milhões de pessoas em função do sol.",
  "A reportagem teve acesso à íntegra da matriz, ainda em versão preliminar, e conversou com os técnicos que a desenharam. Os números surpreendem: em um verão típico, o Rio já perde o equivalente a 11 dias úteis de produtividade por causa do calor extremo — e a conta não inclui saúde pública.",
];

const PARAGRAFOS_BLOQUEADOS = [
  "O documento divide a cidade em cinco zonas térmicas e propõe horários diferentes para cada uma. A Zona Oeste, epicentro das temperaturas extremas, teria as mudanças mais profundas: aulas a partir das 6h, expediente público encerrado às 13h e uma rede de 'pontos de resfriamento' abertos até as 20h.",
  "Há resistência. Sindicatos questionam quem paga a conta da transição; o setor de eventos teme perder a janela do fim de tarde; e uma ala do próprio governo considera a matriz 'alarmista'. Nos bastidores, porém, o dado que encerra a discussão é outro — e ele vem dos hospitais.",
  "Nas três últimas ondas de calor, as internações por causas associadas à temperatura cresceram 62% na rede municipal. A matriz projeta o que acontece se nada mudar até 2030 — e é esse cenário, detalhado a seguir, que transformou céticos em aliados dentro da prefeitura.",
];

export default function LandingCadastro() {
  const viewed = useRef(false);
  const formStarted = useRef(false);
  const [email, setEmail] = useState("");
  const [liberado, setLiberado] = useState(false);

  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    track("lp_view", { lp: LP, variant: VARIANT });
    track("micro_conversion", { lp: LP, action: "wall_view" });
  }, []);

  function cadastrar(e: React.FormEvent) {
    e.preventDefault();
    track("form_submit", { lp: LP, form: "registro_email" });
    track("micro_conversion", { lp: LP, action: "soft_conversion" });
    setLiberado(true);
    track("micro_conversion", { lp: LP, action: "nudge_view" });
  }

  return (
    <main className="min-h-screen bg-white font-[family-name:var(--font-serif)] text-neutral-900">
      {/* Barra institucional */}
      <header className="border-b border-neutral-200 px-5 py-3 text-center">
        <p className="font-[family-name:var(--font-ui)] text-sm font-black tracking-tight">
          O GLOBO
        </p>
      </header>

      {/* Nudge pós-cadastro */}
      {liberado && (
        <div className="sticky top-0 z-40 border-b border-blue-100 bg-blue-50/95 px-4 py-3 backdrop-blur [animation:fade-up_0.5s_ease_both]">
          <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-x-4 gap-y-2 font-[family-name:var(--font-ui)]">
            <p className="text-sm text-blue-900">
              <strong>Reportagem desbloqueada.</strong> Gostou? Leve o jornal
              inteiro por 12x {anual.parcela} no 1º ano.
            </p>
            <button
              type="button"
              data-variant={VARIANT}
              onClick={() => {
                track("cta_click", {
                  lp: LP,
                  variant: VARIANT,
                  cta: CTA_NUDGE,
                  position: "nudge",
                });
                (
                  document.getElementById(
                    "cadastro-checkout"
                  ) as HTMLDialogElement | null
                )?.showModal();
              }}
              className="rounded-full bg-blue-700 px-4 py-1.5 text-xs font-bold text-white hover:bg-blue-800"
            >
              {CTA_NUDGE} →
            </button>
          </div>
        </div>
      )}

      {/* Artigo */}
      <article className="mx-auto max-w-2xl px-5 pb-24 pt-10 md:pt-14">
        <p className="font-[family-name:var(--font-ui)] text-xs font-bold uppercase tracking-[0.25em] text-blue-700">
          Rio · Clima
        </p>
        <h1 className="mt-3 text-4xl font-medium leading-[1.12] md:text-5xl">
          O plano silencioso para mudar o horário do Rio por causa do calor
        </h1>
        <p className="mt-4 text-xl leading-relaxed text-neutral-500">
          Documento obtido pela reportagem propõe reorganizar escolas, obras e
          comércio em função do sol — e os hospitais explicam por quê.
        </p>
        <div className="mt-6 flex items-center gap-3 border-y border-neutral-200 py-3 font-[family-name:var(--font-ui)] text-xs text-neutral-500">
          <span>Da Redação (byline placeholder)</span>
          <span aria-hidden>·</span>
          <span>Reportagem fictícia para este protótipo</span>
          <span aria-hidden>·</span>
          <span>12 min de leitura</span>
        </div>

        {/* Parágrafos livres */}
        <div className="mt-8 space-y-6 text-[1.15rem] leading-[1.85] text-neutral-800">
          {PARAGRAFOS_LIVRES.map((p, i) => (
            <p key={i} className={i === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:text-6xl first-letter:font-bold first-letter:leading-[0.85]" : ""}>
              {p}
            </p>
          ))}
        </div>

        {/* Muro de cadastro OU resto do artigo */}
        {liberado ? (
          <div className="mt-6 space-y-6 text-[1.15rem] leading-[1.85] text-neutral-800 [animation:fade-up_0.6s_ease_both]">
            {PARAGRAFOS_BLOQUEADOS.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p className="text-neutral-400">
              [A reportagem completa continuaria aqui — este protótipo encerra
              o texto neste ponto.]
            </p>
            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-6 text-center font-[family-name:var(--font-ui)]">
              <p className="text-sm font-bold">
                Sua próxima reportagem grátis chega em 30 dias.
              </p>
              <p className="mt-1 text-sm text-neutral-500">
                Assinando, você não espera: acesso ilimitado por 12x{" "}
                {anual.parcela} no 1º ano.
              </p>
              <button
                type="button"
                onClick={() => {
                  track("cta_click", {
                    lp: LP,
                    variant: VARIANT,
                    cta: CTA_NUDGE,
                    position: "fim_artigo",
                  });
                  (
                    document.getElementById(
                      "cadastro-checkout"
                    ) as HTMLDialogElement | null
                  )?.showModal();
                }}
                className="mt-4 rounded-full bg-blue-700 px-6 py-2.5 text-sm font-bold text-white hover:bg-blue-800"
              >
                {CTA_NUDGE} →
              </button>
            </div>
          </div>
        ) : (
          <div className="relative mt-6">
            {/* teaser desfocado */}
            <div
              aria-hidden
              className="select-none space-y-6 text-[1.15rem] leading-[1.85] text-neutral-800 blur-[6px] [mask-image:linear-gradient(to_bottom,black_0%,transparent_90%)]"
            >
              <p>{PARAGRAFOS_BLOQUEADOS[0]}</p>
              <p>{PARAGRAFOS_BLOQUEADOS[1].slice(0, 220)}…</p>
            </div>

            {/* muro */}
            <div className="relative z-10 mx-auto -mt-56 max-w-md">
              <div className="rounded-2xl border border-neutral-200 bg-white p-7 text-center shadow-2xl md:p-8">
                <p className="font-[family-name:var(--font-ui)] text-[11px] font-bold uppercase tracking-[0.25em] text-blue-700">
                  Conteúdo para leitores cadastrados
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-ui)] text-2xl font-extrabold tracking-tight">
                  Leia esta reportagem completa. Grátis.
                </h2>
                <p className="mt-2 font-[family-name:var(--font-ui)] text-sm leading-relaxed text-neutral-500">
                  Cadastre seu e-mail e ganhe <strong>1 reportagem completa
                  por mês</strong>, sem pagar nada. Sem cartão, sem
                  compromisso.
                </p>
                <form onSubmit={cadastrar} className="mt-5">
                  <label htmlFor="email-wall" className="sr-only">
                    Seu e-mail
                  </label>
                  <input
                    id="email-wall"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => {
                      if (formStarted.current) return;
                      formStarted.current = true;
                      track("form_start", { lp: LP, form: "registro_email" });
                    }}
                    className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-center font-[family-name:var(--font-ui)] text-[15px] outline-none focus:border-blue-600"
                  />
                  <button
                    type="submit"
                    data-variant={VARIANT}
                    onClick={() =>
                      track("cta_click", {
                        lp: LP,
                        variant: VARIANT,
                        cta: CTA_WALL,
                        position: "wall",
                      })
                    }
                    className="mt-3 w-full rounded-lg bg-blue-700 px-6 py-3.5 font-[family-name:var(--font-ui)] text-[15px] font-bold text-white transition-colors hover:bg-blue-800 active:scale-[0.99]"
                  >
                    {CTA_WALL}
                  </button>
                </form>
                <p className="mt-3 font-[family-name:var(--font-ui)] text-[11px] leading-relaxed text-neutral-400">
                  Ao cadastrar, você aceita receber a newsletter gratuita
                  (cancele quando quiser). {LEGAL.lgpd}
                </p>
                <p className="mt-4 border-t border-neutral-100 pt-3 font-[family-name:var(--font-ui)] text-xs text-neutral-500">
                  Já é assinante?{" "}
                  <span className="font-semibold text-blue-700">
                    Entrar (placeholder)
                  </span>
                </p>
              </div>
            </div>
          </div>
        )}
      </article>

      <dialog
        id="cadastro-checkout"
        className="m-auto w-[min(92vw,26rem)] rounded-2xl border border-neutral-200 bg-white p-8 text-center backdrop:bg-neutral-900/60"
      >
        <p className="font-[family-name:var(--font-ui)] text-xl font-extrabold">
          Próximo passo: checkout
        </p>
        <p className="mt-3 font-[family-name:var(--font-ui)] text-sm leading-relaxed text-neutral-600">
          Protótipo — o e-mail já cadastrado ({email || "—"}) seguiria
          preenchido para o checkout do Digital Anual, encurtando o funil.
        </p>
        <form method="dialog" className="mt-6">
          <button className="rounded-lg border border-neutral-300 px-5 py-2 font-[family-name:var(--font-ui)] text-sm font-semibold text-neutral-700 hover:bg-neutral-100">
            Voltar
          </button>
        </form>
      </dialog>

      <footer className="border-t border-neutral-200 px-5 py-8 text-center font-[family-name:var(--font-ui)] text-[11px] leading-relaxed text-neutral-400">
        <p>
          Reportagem fictícia criada para este protótipo. Preços placeholder:
          12x {anual.parcela} no 1º ano, depois {anual.cheio}/ano.{" "}
          {LEGAL.naoCobramos}
        </p>
      </footer>
    </main>
  );
}
