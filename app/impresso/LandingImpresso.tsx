"use client";

import { useEffect, useRef, useState } from "react";
import { OFERTAS, LEGAL } from "@/lib/offers";
import { track } from "@/lib/track";

const LP = "impresso";
const VARIANT = "A"; // A: "Quero receber em casa" · B (sugerida): "Assinar o impresso"
const CTA_LABEL = "Quero receber em casa";

const impresso = OFERTAS.impresso7d;

type UF = "RJ" | "SP" | "MG" | "ES";

const ESTADOS: Record<
  UF,
  {
    nome: string;
    gentilico: string;
    manchete: string;
    ritual: string;
    entrega: string;
  }
> = {
  RJ: {
    nome: "Rio de Janeiro",
    gentilico: "carioca",
    manchete: "O jornal que carrega o Rio no DNA, na porta da sua casa",
    ritual:
      "Domingo de manhã, mesa posta na varanda, o barulho do papel abrindo na página do segundo caderno. O Rio inteiro — do Centro a Niterói — cabe nesse ritual.",
    entrega: "Entrega na capital, Grande Rio, Região dos Lagos e principais cidades fluminenses.",
  },
  SP: {
    nome: "São Paulo",
    gentilico: "paulistano",
    manchete: "O olhar do Rio sobre o Brasil, na sua mesa paulistana",
    ritual:
      "Sábado sem pressa, padaria da esquina, café coado e um jornal de verdade aberto sobre a mesa. Em São Paulo, o papel é a sua pausa da tela.",
    entrega: "Entrega na capital, ABC, Alphaville e principais cidades do interior paulista.",
  },
  MG: {
    nome: "Minas Gerais",
    gentilico: "mineiro",
    manchete: "Café passado, pão de queijo quente e o jornal na mesa",
    ritual:
      "Em Minas, notícia boa se lê com calma. O impresso chega cedinho e acompanha o café da manhã como manda a tradição — sem pressa, sem notificação.",
    entrega: "Entrega em Belo Horizonte, região metropolitana e principais cidades mineiras.",
  },
  ES: {
    nome: "Espírito Santo",
    gentilico: "capixaba",
    manchete: "O jornal chega com a brisa da manhã capixaba",
    ritual:
      "Da Praia do Canto a Jardim da Penha, o dia começa com o papel na mão e o mar na janela. O impresso é o seu momento antes de o mundo acelerar.",
    entrega: "Entrega em Vitória, Vila Velha, Serra e principais cidades do Espírito Santo.",
  },
};

function Cta({ position, uf }: { position: string; uf: UF }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <p className="font-[family-name:var(--font-ui)] text-sm text-[#6b5d4f]">
        Junte-se às <strong>dezenas de milhares de famílias*</strong> que
        recebem O GLOBO em casa
      </p>
      <button
        type="button"
        data-variant={VARIANT}
        onClick={() => {
          track("cta_click", {
            lp: LP,
            variant: VARIANT,
            cta: CTA_LABEL,
            position,
            estado: uf,
          });
          const dlg = document.getElementById(
            "impresso-checkout"
          ) as HTMLDialogElement | null;
          dlg?.showModal();
        }}
        className="rounded-sm bg-[#8a1c1c] px-10 py-4 font-[family-name:var(--font-ui)] text-sm font-bold uppercase tracking-[0.15em] text-[#f7f1e3] shadow-[3px_3px_0_#2b2420] transition-transform hover:-translate-y-0.5 active:translate-y-0"
      >
        {CTA_LABEL}
      </button>
      <p className="font-[family-name:var(--font-ui)] text-xs text-[#8a7a68]">
        {impresso.promo}/mês nos {impresso.promoMeses} primeiros meses ·{" "}
        {LEGAL.cancelamento.toLowerCase()}
      </p>
    </div>
  );
}

export default function LandingImpresso() {
  const viewed = useRef(false);
  const [uf, setUf] = useState<UF>("RJ");
  const e = ESTADOS[uf];

  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    track("lp_view", { lp: LP, variant: VARIANT });
  }, []);

  return (
    <main className="min-h-screen bg-[#f2ead8] font-[family-name:var(--font-serif)] text-[#2b2420] [background-image:repeating-linear-gradient(0deg,rgba(43,36,32,0.025)_0px,rgba(43,36,32,0.025)_1px,transparent_1px,transparent_3px)]">
      {/* Cabeçalho de jornal */}
      <header className="border-b-2 border-[#2b2420] px-5 pb-4 pt-8 text-center">
        <p className="font-[family-name:var(--font-ui)] text-[10px] font-semibold uppercase tracking-[0.35em] text-[#8a7a68]">
          Edição impressa · 7 dias por semana
        </p>
        <p className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
          O GLOBO
        </p>
        <p className="mt-2 font-[family-name:var(--font-ui)] text-[11px] uppercase tracking-[0.2em] text-[#6b5d4f]">
          Rio de Janeiro · São Paulo · Minas Gerais · Espírito Santo
        </p>
      </header>

      {/* Seletor de estado */}
      <section className="px-5 pt-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-[family-name:var(--font-ui)] text-sm font-semibold uppercase tracking-[0.2em] text-[#6b5d4f]">
            Onde o jornal vai chegar?
          </p>
          <div
            role="radiogroup"
            aria-label="Escolha seu estado"
            className="mt-4 grid grid-cols-4 gap-2 sm:gap-3"
          >
            {(Object.keys(ESTADOS) as UF[]).map((sigla) => (
              <button
                key={sigla}
                role="radio"
                aria-checked={uf === sigla}
                onClick={() => {
                  setUf(sigla);
                  track("micro_conversion", {
                    lp: LP,
                    action: "estado_select",
                    estado: sigla,
                  });
                }}
                className={`rounded-sm border-2 px-2 py-3 font-[family-name:var(--font-ui)] transition-all ${
                  uf === sigla
                    ? "border-[#2b2420] bg-[#2b2420] text-[#f7f1e3] shadow-[3px_3px_0_#8a1c1c]"
                    : "border-[#c9b99a] bg-[#f7f1e3]/60 text-[#6b5d4f] hover:border-[#2b2420]"
                }`}
              >
                <span className="block text-lg font-bold">{sigla}</span>
                <span className="block text-[10px] uppercase tracking-wide max-sm:hidden">
                  {ESTADOS[sigla].nome}
                </span>
              </button>
            ))}
          </div>
          <p className="mt-3 font-[family-name:var(--font-ui)] text-xs text-[#8a7a68]">
            Mesmo preço nos quatro estados. Sem CEP, sem burocracia — isso fica
            para depois.
          </p>
        </div>
      </section>

      {/* Hero regionalizado */}
      <section className="px-5 py-14 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold leading-[1.1] md:text-6xl">
            {e.manchete}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-xl leading-relaxed text-[#5a4d40]">
            {e.ritual}
          </p>
          <div className="mt-10">
            <Cta position="hero" uf={uf} />
          </div>
        </div>
      </section>

      {/* O ritual, em três tempos */}
      <section className="border-y-2 border-[#2b2420] bg-[#ece1c8] px-5 py-14 md:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-bold md:text-4xl">
            O que a tela não entrega
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {[
              [
                "🗞️",
                "Chega antes do seu despertador",
                `O jornal na porta nas primeiras horas da manhã, todos os dias. ${e.entrega}`,
              ],
              [
                "📖",
                "Leitura com começo, meio e fim",
                "O impresso tem última página. Você fecha o jornal informado — não exausto de rolagem infinita.",
              ],
              [
                "🥐",
                "O rito do fim de semana",
                "Sábado e domingo com cadernos de cultura, imóveis e lazer para esticar o café da manhã sem culpa.",
              ],
            ].map(([icone, titulo, desc]) => (
              <div key={titulo} className="text-center">
                <p className="text-4xl" aria-hidden>
                  {icone}
                </p>
                <h3 className="mt-4 text-xl font-bold">{titulo}</h3>
                <p className="mt-2 font-[family-name:var(--font-ui)] text-sm leading-relaxed text-[#5a4d40]">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bônus digital */}
      <section className="px-5 py-14 md:py-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-sm border-2 border-dashed border-[#8a7a68] bg-[#f7f1e3]/70 p-8 text-center">
          <p className="font-[family-name:var(--font-ui)] text-xs font-bold uppercase tracking-[0.25em] text-[#8a1c1c]">
            E o digital vai junto
          </p>
          <p className="max-w-lg text-xl leading-relaxed">
            Assinante do impresso leva o <strong>acesso digital completo</strong>:
            site, app e edição do dia no tablet. O papel de manhã, a tela o
            resto do dia.
          </p>
        </div>
      </section>

      {/* Preço + CTA final */}
      <section className="px-5 pb-20 text-center">
        <div className="mx-auto max-w-md border-4 border-double border-[#2b2420] bg-[#f7f1e3] p-8">
          <p className="font-[family-name:var(--font-ui)] text-xs font-bold uppercase tracking-[0.25em] text-[#6b5d4f]">
            Impresso 7 dias · {e.nome}
          </p>
          <p className="mt-4 flex items-baseline justify-center gap-2">
            <span className="text-6xl font-bold">{impresso.promo}</span>
            <span className="font-[family-name:var(--font-ui)] text-sm text-[#6b5d4f]">
              /mês
            </span>
          </p>
          <p className="mt-2 font-[family-name:var(--font-ui)] text-xs text-[#8a7a68]">
            nos {impresso.promoMeses} primeiros meses · depois {impresso.depois}
            /mês · mesmo preço em RJ, SP, MG e ES
          </p>
          <div className="mt-8">
            <Cta position="final" uf={uf} />
          </div>
        </div>
      </section>

      <dialog
        id="impresso-checkout"
        className="m-auto w-[min(92vw,26rem)] border-2 border-[#2b2420] bg-[#f7f1e3] p-8 text-center backdrop:bg-[#2b2420]/70"
      >
        <p className="text-xl font-bold">Próximo passo: endereço de entrega</p>
        <p className="mt-3 font-[family-name:var(--font-ui)] text-sm leading-relaxed text-[#5a4d40]">
          Protótipo — em produção, este clique abriria o passo de endereço
          (CEP só aqui, nunca antes) e o checkout do Impresso 7 dias em{" "}
          {ESTADOS[uf].nome}.
        </p>
        <form method="dialog" className="mt-6">
          <button className="border border-[#2b2420] px-5 py-2 font-[family-name:var(--font-ui)] text-xs font-bold uppercase tracking-widest hover:bg-[#2b2420] hover:text-[#f7f1e3]">
            Voltar
          </button>
        </form>
      </dialog>

      <footer className="border-t border-[#c9b99a] px-5 py-8 text-center font-[family-name:var(--font-ui)] text-[11px] leading-relaxed text-[#8a7a68]">
        <p>
          *Número ilustrativo, a confirmar. Preços placeholder:{" "}
          {impresso.promo}/mês por {impresso.promoMeses} meses, depois{" "}
          {impresso.depois}/mês. Áreas de entrega ilustrativas, sujeitas a
          confirmação por CEP no checkout.
        </p>
        <p className="mt-2">
          {LEGAL.lgpd} · {LEGAL.naoCobramos}
        </p>
      </footer>
    </main>
  );
}
