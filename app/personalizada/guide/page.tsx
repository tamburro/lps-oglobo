import type { Metadata } from "next";
import GuideLayout, { GuideSection } from "@/components/GuideLayout";

export const metadata: Metadata = {
  title: "Guia — Feita para o seu interesse",
};

export default function Guide() {
  return (
    <GuideLayout
      slug="personalizada"
      titulo="Feita para o seu interesse"
      angulo="Personalização por segmento (self-selection)"
      oferta="Digital Anual — 12x R$ 9,90 no 1º ano"
      stack={["Next.js 14", "Tailwind", "Estado React (multi-select)", "Space Grotesk"]}
      eventos={[
        "lp_view { lp, variant }",
        "micro_conversion { action: interesse_toggle, interesse, ativo, selecionados }",
        "cta_click { cta, position, interesses }",
      ]}
    >
      <GuideSection titulo="O ângulo">
        <p>
          Auto-segmentação: em vez de adivinhar o leitor por cookie, a página
          pede que ele se declare — e o esforço de escolher já é engajamento
          (efeito IKEA aplicado a copy). Ao tocar em Economia, Política, Rio,
          Esportes ou Cultura, o leitor reescreve a página: a promessa central,
          os três cards de valor, a prova social e o próprio rótulo do CTA
          (&quot;Assinar meu O GLOBO de Economia +2&quot;).
        </p>
        <p>
          A seleção viaja nos eventos de analytics e seguiria para o onboarding
          pós-compra — personalização que começa na LP e não morre nela.
        </p>
      </GuideSection>

      <GuideSection titulo="Decisões de conversão">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            O estado vazio não é vazio: um cartão tracejado explica o que
            acontece ao escolher — instrução como curiosidade, e o CTA continua
            funcional com rótulo genérico (sem interesse escolhido ninguém fica
            travado).
          </li>
          <li>
            Com 1 interesse, os 3 cards aprofundam esse tema; com vários, cada
            card representa um tema — a grade responde à combinação.
          </li>
          <li>
            Seção &quot;personalizado no destaque, completo no acesso&quot;
            mata a objeção de que personalizar = assinatura capada.
          </li>
          <li>
            Cada toggle é micro-conversão com contagem de selecionados — vira
            mapa de demanda por editoria, útil além da LP.
          </li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Técnica e performance">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Paletas por interesse são classes Tailwind completas escritas no
            objeto de dados (nada de interpolação dinâmica que o purge não
            enxerga).
          </li>
          <li>
            Blocos adaptativos com <code>aria-live=&quot;polite&quot;</code> e
            chips com <code>aria-pressed</code> — a personalização é anunciada
            por leitores de tela.
          </li>
          <li>Sem imagens, sem libs de motion: a interatividade É a experiência.</li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Tratamento visual">
        <p>
          Base neutra quase-branca com Space Grotesk e chips pílula: linguagem
          de configurador de produto, não de jornal. A cor entra apenas como
          consequência da escolha do leitor (verde-esmeralda para Economia,
          índigo para Política…), incluindo o gradiente do CTA — a página
          literalmente assume a cor do interesse principal.
        </p>
      </GuideSection>
    </GuideLayout>
  );
}
