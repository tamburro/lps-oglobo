"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { OFERTAS, LEGAL } from "@/lib/offers";
import { track } from "@/lib/track";

const ThreeHero = dynamic(() => import("./ThreeHero"), { ssr: false });

const LP = "narrativa";
const VARIANT = "A"; // A: "Continuar lendo — assinar" · B (sugerida): "Desbloquear a reportagem"
const CTA_LABEL = "Continuar lendo — assinar";

const anual = OFERTAS.digitalAnual;

export default function LandingNarrativa() {
  const rootRef = useRef<HTMLDivElement>(null);
  const viewed = useRef(false);

  useEffect(() => {
    if (!viewed.current) {
      viewed.current = true;
      track("lp_view", { lp: LP, variant: VARIANT });
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: { revert: () => void } | undefined;
    let disposed = false;

    (async () => {
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // barra de progresso de leitura
        gsap.to("[data-progress]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-historia]",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
          },
        });

        // título do hero afunda enquanto a água sobe
        gsap.to("[data-hero-titulo]", {
          yPercent: 30,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-hero]",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        // capítulos: texto sobe, imagem em parallax
        gsap.utils.toArray<HTMLElement>("[data-cap]").forEach((cap) => {
          gsap.from(cap.querySelectorAll("[data-anima]"), {
            y: 48,
            opacity: 0,
            stagger: 0.12,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: cap, start: "top 70%" },
          });
          const img = cap.querySelector("[data-parallax]");
          if (img) {
            gsap.fromTo(
              img,
              { yPercent: -12 },
              {
                yPercent: 12,
                ease: "none",
                scrollTrigger: {
                  trigger: cap,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
        });

        // seção de tensão: pin + frases reveladas uma a uma
        const frases = gsap.utils.toArray<HTMLElement>("[data-frase]");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: "[data-tensao]",
            start: "top top",
            end: "+=220%",
            pin: true,
            scrub: 0.5,
          },
        });
        frases.forEach((f, i) => {
          tl.fromTo(
            f,
            { opacity: 0.12 },
            { opacity: 1, duration: 1, ease: "none" },
            i
          );
        });

        // paywall: entrada + evento
        gsap.from("[data-paywall-card]", {
          y: 80,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-paywall]",
            start: "top 75%",
            once: true,
            onEnter: () =>
              track("micro_conversion", { lp: LP, action: "paywall_view" }),
          },
        });

        // marcos de progresso da história
        [25, 50, 75].forEach((pct) => {
          ScrollTrigger.create({
            trigger: "[data-historia]",
            start: `${pct}% bottom`,
            once: true,
            onEnter: () =>
              track("micro_conversion", {
                lp: LP,
                action: "story_progress",
                pct,
              }),
          });
        });
      }, rootRef);
    })();

    return () => {
      disposed = true;
      ctx?.revert();
    };
  }, []);

  function abrirCheckout(position: string) {
    track("cta_click", { lp: LP, variant: VARIANT, cta: CTA_LABEL, position });
    (
      document.getElementById("narrativa-checkout") as HTMLDialogElement | null
    )?.showModal();
  }

  return (
    <div
      ref={rootRef}
      className="bg-[#03070f] font-[family-name:var(--font-body)] text-slate-200"
    >
      {/* barra de progresso */}
      <div className="fixed inset-x-0 top-0 z-50 h-1 bg-white/10">
        <div
          data-progress
          className="h-full origin-left scale-x-0 bg-gradient-to-r from-sky-400 to-cyan-300"
        />
      </div>

      <main>
        {/* HERO */}
        <section
          data-hero
          className="relative flex h-[100svh] items-center justify-center overflow-hidden [background:radial-gradient(ellipse_at_bottom,#0a1e33_0%,#03070f_70%)]"
        >
          <ThreeHero />
          <div
            data-hero-titulo
            className="relative z-10 mx-auto max-w-4xl px-5 text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-sky-300/80">
              O GLOBO · Reportagem imersiva
            </p>
            <h1 className="mt-6 font-[family-name:var(--font-display)] text-5xl font-semibold leading-[1.02] text-white md:text-8xl">
              Os rios
              <br />
              invisíveis
            </h1>
            <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-slate-300 md:text-lg">
              Sob o asfalto do Rio, dezenas de rios enterrados continuam
              correndo. Um deles está subindo.
            </p>
            <p className="mt-10 text-xs uppercase tracking-[0.3em] text-slate-500">
              Role para mergulhar ↓
            </p>
          </div>
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#03070f] to-transparent"
          />
        </section>

        {/* HISTÓRIA */}
        <div data-historia>
          {/* Capítulo 1 */}
          <section data-cap className="mx-auto max-w-2xl px-5 py-24 md:py-32">
            <p
              data-anima
              className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-400"
            >
              Capítulo 1 · O mapa que ninguém abriu
            </p>
            <p
              data-anima
              className="mt-8 font-[family-name:var(--font-display)] text-2xl leading-relaxed text-slate-100 md:text-[1.75rem] md:leading-relaxed"
            >
              O engenheiro aposentado guardava o mapa havia quarenta anos.
              Papel vegetal, escala 1:2.000, o carimbo de um órgão que não
              existe mais.
            </p>
            <p data-anima className="mt-6 text-lg leading-relaxed text-slate-400">
              Nele, a cidade tem veias. Linhas azuis cruzam quarteirões onde
              hoje só há asfalto: o Comprido, o Trapicheiros, o Joana, o
              Maracanã — rios que a cidade enterrou vivos ao longo de um
              século, canalizados sob avenidas que herdaram seus nomes.
            </p>
            <figure data-anima className="mt-12 overflow-hidden rounded-lg">
              <div className="max-h-[420px] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  data-parallax
                  src="https://picsum.photos/seed/oglobo-rios-1/1200/800"
                  alt="Imagem placeholder da reportagem — galeria subterrânea"
                  width={1200}
                  height={800}
                  loading="lazy"
                  className="w-full scale-110 object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-slate-500">
                Galeria sob a Zona Norte: o rio segue correndo no escuro. (foto
                placeholder)
              </figcaption>
            </figure>
          </section>

          {/* Capítulo 2 */}
          <section data-cap className="mx-auto max-w-2xl px-5 py-24 md:py-32">
            <p
              data-anima
              className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-400"
            >
              Capítulo 2 · A medição proibida
            </p>
            <p
              data-anima
              className="mt-8 font-[family-name:var(--font-display)] text-2xl leading-relaxed text-slate-100 md:text-[1.75rem] md:leading-relaxed"
            >
              Durante oito meses, a reportagem desceu com técnicos a doze
              galerias. Em três delas, o nível da água subia a cada visita.
            </p>
            <p data-anima className="mt-6 text-lg leading-relaxed text-slate-400">
              Os dados batiam com um relatório interno que a prefeitura nunca
              publicou — e que O GLOBO obteve na íntegra. Nele, uma tabela
              lista 14 pontos da cidade por &quot;risco de afloramento&quot;.
              Três recebem a nota máxima. Dois ficam a menos de um quilômetro
              de uma estação de metrô.
            </p>
            <blockquote
              data-anima
              className="mt-10 border-l-2 border-sky-400 pl-6 font-[family-name:var(--font-display)] text-xl italic leading-relaxed text-sky-100"
            >
              “A gente não enterrou os rios. A gente só adiou o encontro.”
              <footer className="mt-3 text-sm not-italic text-slate-500">
                — hidróloga consultada pela reportagem (citação placeholder)
              </footer>
            </blockquote>
          </section>
        </div>

        {/* TENSÃO (pinada) */}
        <section
          data-tensao
          className="flex h-[100svh] items-center [background:radial-gradient(ellipse_at_center,#0a1e33_0%,#03070f_75%)]"
        >
          <div className="mx-auto max-w-3xl px-5">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-400">
              Capítulo 3 · O dia marcado
            </p>
            <div className="mt-10 space-y-8 font-[family-name:var(--font-display)] text-3xl leading-snug text-white md:text-5xl">
              <p data-frase>O relatório tem uma última página.</p>
              <p data-frase>
                Nela, os técnicos estimam <em className="text-sky-300">a data</em>{" "}
                em que a água volta à superfície.
              </p>
              <p data-frase>
                Não é uma década. Não é um ano.{" "}
                <span className="text-sky-300">É uma estação do ano — e ela
                está no calendário deste ano.</span>
              </p>
            </div>
          </div>
        </section>

        {/* PAYWALL */}
        <section data-paywall className="relative px-5 pb-28 pt-10 md:pb-36">
          {/* texto que se dissolve */}
          <div className="pointer-events-none mx-auto max-w-2xl select-none [mask-image:linear-gradient(to_bottom,black_0%,transparent_85%)]">
            <p className="text-lg leading-relaxed text-slate-400">
              A estação apontada pelo relatório coincide com o período em que
              as chuvas na bacia do rio historicamente superam os 40% da média
              — e com o cronograma de uma obra que remove, justamente, a única
              válvula de alívio construída nos anos…
            </p>
            <p className="mt-6 text-lg leading-relaxed text-slate-500">
              A partir daqui, a reportagem detalha os 14 pontos de risco, nomeia
              os bairros, publica a íntegra do relatório e ouve quem decidiu
              não agir. Os documentos, os mapas interativos e a resposta da
              prefeitura…
            </p>
          </div>

          <div
            data-paywall-card
            className="relative z-10 mx-auto -mt-6 max-w-lg rounded-2xl border border-sky-400/25 bg-[#0a1626]/95 p-8 text-center shadow-[0_30px_80px_rgba(2,10,20,0.8)] backdrop-blur md:p-10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">
              Você leu 68% desta história
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold text-white md:text-4xl">
              A parte que muda tudo
              <br />é a que falta.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Reportagens assim levam meses e custam caro. Quem paga é o
              assinante — e é por isso que elas existem.
            </p>
            <button
              type="button"
              data-variant={VARIANT}
              onClick={() => abrirCheckout("paywall")}
              className="mt-8 w-full rounded-lg bg-gradient-to-r from-sky-400 to-cyan-300 px-8 py-4 text-base font-bold text-[#03070f] transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              {CTA_LABEL}
            </button>
            <p className="mt-4 text-xs text-slate-500">
              12x {anual.parcela} no 1º ano · acesso imediato a esta e todas as
              reportagens · {LEGAL.cancelamento.toLowerCase()}
            </p>
            <p className="mt-6 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-slate-600">
              +400 mil assinantes* apoiam o jornalismo que desce na galeria em
              vez de requentar release.
            </p>
          </div>
        </section>
      </main>

      <dialog
        id="narrativa-checkout"
        className="m-auto w-[min(92vw,26rem)] rounded-2xl border border-sky-900 bg-[#0a1626] p-8 text-center text-slate-200 backdrop:bg-black/85"
      >
        <p className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
          Próximo passo: checkout
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          Protótipo — em produção, este clique abriria o checkout e, após a
          confirmação, devolveria o leitor exatamente a este ponto da
          reportagem.
        </p>
        <form method="dialog" className="mt-6">
          <button className="rounded-lg border border-slate-600 px-5 py-2 text-sm text-slate-300 hover:border-slate-400">
            Voltar
          </button>
        </form>
      </dialog>

      <footer className="border-t border-white/5 px-5 py-8 text-center text-[11px] leading-relaxed text-slate-600">
        <p>
          Reportagem fictícia criada para este protótipo — pessoas, documentos
          e dados são ilustrativos. *Número de assinantes ilustrativo. Preços
          placeholder: 12x {anual.parcela} no 1º ano, depois {anual.cheio}/ano.
        </p>
        <p className="mt-2">
          {LEGAL.lgpd} · {LEGAL.naoCobramos}
        </p>
      </footer>
    </div>
  );
}
