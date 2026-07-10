import type { Metadata } from "next";
import GuideLayout, { GuideSection } from "@/components/GuideLayout";

export const metadata: Metadata = {
  title: "Guia — Mais que notícia, um hábito",
};

export default function Guide() {
  return (
    <GuideLayout
      slug="habito-diario"
      titulo="Mais que notícia, um hábito"
      angulo="Utilidade / formação de hábito (modelo bundle do NYT)"
      oferta="Digital Mensal — 60 dias grátis, depois R$ 39,90/mês"
      stack={["Next.js 14", "Tailwind", "IntersectionObserver", "Sora"]}
      eventos={[
        "lp_view { lp, variant }",
        "micro_conversion { action: momento_view, momento: 06h10…22h00 }",
        "cta_click { cta, position: final }",
      ]}
    >
      <GuideSection titulo="O ângulo">
        <p>
          O playbook que levou o NYT a 10M+ de assinantes: vender o{" "}
          <em>bundle de hábitos</em>, não o acesso à notícia. A página
          transforma cinco produtos (newsletter, podcast, app, edição
          vespertina, colunistas) em cinco momentos de um dia real — 06h10,
          07h40, 12h30, 18h30, 22h00 — e faz o leitor <em>viver</em> esse dia
          rolando a página, com um relógio fixo marcando a hora.
        </p>
        <p>
          O fechamento reconverte o bundle em preço-âncora de hábito:
          &quot;o dia inteiro por R$ 1,33&quot; — o custo diário do plano
          mensal, comparado ao café da própria narrativa.
        </p>
      </GuideSection>

      <GuideSection titulo="Decisões de conversão">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Cada momento do dia visto dispara{" "}
            <code>micro_conversion momento_view</code> — o funil de scroll
            mostra em qual hábito o interesse cai.
          </li>
          <li>
            CTA único no fim, após o leitor ter &quot;vivido&quot; o dia — em
            página de narrativa linear, CTA no meio compete com a própria
            história.
          </li>
          <li>
            Prova social de uso (&quot;9x por dia&quot;) em vez de contagem de
            assinantes: numa página sobre hábito, a métrica certa é frequência.
          </li>
          <li>Grade-resumo dos 5 produtos ao lado do preço, para fechar a conta de valor.</li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Técnica e performance">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            O &quot;céu&quot; da página (gradiente fixo) muda de manhã → dia →
            noite conforme o momento ativo, via troca de classe +{" "}
            <code>transition</code> CSS — efeito de scrollytelling sem GSAP.
          </li>
          <li>
            <code>IntersectionObserver</code> com{" "}
            <code>rootMargin: -40%/-40%</code> define o momento ativo no centro
            da viewport; cartões inativos ficam a 50% de opacidade e 97% de
            escala.
          </li>
          <li>Zero imagens; ícones são emoji — a página carrega em um frame.</li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Tratamento visual">
        <p>
          Creme quente, cantos generosos, sombras suaves e Sora — linguagem de
          app de bem-estar, não de jornal. É proposital: o produto vendido aqui
          é rotina boa, e o gradiente que escurece rumo ao índigo noturno faz o
          tempo passar visualmente. Nenhuma outra página do kit usa cor como
          narrativa temporal.
        </p>
      </GuideSection>
    </GuideLayout>
  );
}
