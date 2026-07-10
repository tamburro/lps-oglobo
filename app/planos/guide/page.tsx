import type { Metadata } from "next";
import GuideLayout, { GuideSection } from "@/components/GuideLayout";

export const metadata: Metadata = {
  title: "Guia — Comparador de planos",
};

export default function Guide() {
  return (
    <GuideLayout
      slug="planos"
      titulo="Comparador de planos"
      angulo="Clareza de preço / redução de paralisia de decisão"
      oferta="Digital Mensal · Digital Anual (recomendado) · Impresso 7 dias"
      stack={["Next.js 14", "Tailwind", "Tabela HTML semântica", "Figtree"]}
      eventos={[
        "lp_view { lp, variant }",
        "micro_conversion { action: toggle_ciclo, ciclo }",
        "cta_click { cta, plano, ciclo, position: card|tabela }",
      ]}
    >
      <GuideSection titulo="O ângulo">
        <p>
          Página para o visitante que já quer assinar e só precisa{" "}
          <em>não desistir na escolha</em>. Três antídotos à paralisia: (1)
          apenas 3 planos, (2) um recomendado com defaults sociais
          (&quot;escolhido por 7 em cada 10&quot;, elevação visual, selo), (3)
          preços com a transição promocional explícita — o &quot;depois de X
          meses custa Y&quot; aparece no card, não escondido no rodapé.
        </p>
        <p>
          O toggle mensal↔anual não esconde planos: reapresenta o preço do
          anual no recorte pedido (equivalente mensal em 12x vs. total do 1º
          ano). O anual começa pré-selecionado (variante A) — o default é a
          recomendação.
        </p>
      </GuideSection>

      <GuideSection titulo="Decisões de conversão">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Hierarquia de CTA: sólido azul apenas no recomendado; os outros são
            ghost — três botões, uma dominância.
          </li>
          <li>
            Tabela comparativa com coluna do recomendado tingida — o olho
            escaneia a coluna &quot;mais cheia de ✓&quot; já destacada.
          </li>
          <li>
            Trio de garantias (segurança, cancelamento, &quot;não cobramos por
            telefone&quot;) entre a tabela e o rodapé — última objeção antes do
            clique.
          </li>
          <li>
            Evento de CTA carrega <code>plano + ciclo + posição</code> (card
            vs. tabela): dá para saber qual superfície converte.
          </li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Técnica e performance">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Tabela é <code>&lt;table&gt;</code> de verdade (não grid de divs):
            acessível, e com <code>overflow-x-auto</code> + largura mínima vira
            scroll horizontal digno no mobile.
          </li>
          <li>
            Toggle com <code>aria-pressed</code>; troca de ciclo é só re-render
            de strings — zero layout shift nos cards (nota de preço com altura
            mínima reservada).
          </li>
          <li>Sem imagens, sem motion além de micro-transições — página utilitária carrega instantânea.</li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Tratamento visual">
        <p>
          O visual mais &quot;SaaS pricing&quot; do kit, de propósito: fundo
          slate claro, cards brancos, um único azul institucional e Figtree.
          Nenhum artifício editorial — quando o trabalho da página é comparar,
          qualquer teatro visual vira ruído.
        </p>
      </GuideSection>
    </GuideLayout>
  );
}
