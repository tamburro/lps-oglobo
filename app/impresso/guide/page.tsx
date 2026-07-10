import type { Metadata } from "next";
import GuideLayout, { GuideSection } from "@/components/GuideLayout";

export const metadata: Metadata = {
  title: "Guia — O ritual do impresso",
};

export default function Guide() {
  return (
    <GuideLayout
      slug="impresso"
      titulo="O ritual do impresso"
      angulo="Local + tangível + pertencimento"
      oferta="Impresso 7 dias — R$ 44,90/mês por 3 meses, depois R$ 179,90 (RJ, SP, MG, ES)"
      stack={["Next.js 14", "Tailwind", "Estado React (seletor de UF)", "Crimson Pro + Work Sans"]}
      eventos={[
        "lp_view { lp, variant }",
        "micro_conversion { action: estado_select, estado: RJ|SP|MG|ES }",
        "cta_click { cta, position, estado }",
      ]}
    >
      <GuideSection titulo="O ângulo">
        <p>
          Produto físico se vende com sentidos e pertencimento, não com
          features. A página vende o <em>ritual</em> — o barulho do papel, o
          café, a manhã sem tela — e regionaliza esse ritual: um seletor de
          estado (RJ, SP, MG, ES) troca manchete, cena e nota de entrega para
          falar com o leitor no sotaque dele. O carioca lê &quot;o jornal que
          carrega o Rio no DNA&quot;; o mineiro, &quot;café passado e pão de
          queijo&quot;.
        </p>
        <p>
          O seletor pede a menor informação possível (um toque, sem CEP) e
          devolve personalização imediata — o CEP fica para o checkout, onde
          pertence. Cada troca de estado é uma micro-conversão rastreada, e o
          estado escolhido viaja junto no evento de CTA.
        </p>
      </GuideSection>

      <GuideSection titulo="Decisões de conversão">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            &quot;Mesmo preço nos quatro estados&quot; dito duas vezes — mata a
            suspeita de taxa de entrega escondida.
          </li>
          <li>
            Preço promocional com transição honesta ({"3 meses → R$ 179,90"})
            visível no cartão de preço, não no rodapé.
          </li>
          <li>
            Bônus digital incluído apresentado como caixa de &quot;cupom&quot;
            tracejada — o impresso é o herói, o digital é o brinde.
          </li>
          <li>
            Prova social em unidade coerente com o produto:{" "}
            <em>famílias que recebem em casa</em>, não usuários de app.
          </li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Técnica e performance">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Personalização 100% client-side com um <code>useState</code> — sem
            geolocalização, sem cookie, sem flash de conteúdo errado (RJ é o
            default, coerente com a marca).
          </li>
          <li>
            Textura de papel via <code>repeating-linear-gradient</code> de 3px
            — custo zero de rede, sem imagem de textura.
          </li>
          <li>
            Seletor com <code>role=&quot;radiogroup&quot;</code>/
            <code>aria-checked</code>: semanticamente é uma escolha única.
          </li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Tratamento visual">
        <p>
          Papel-manteiga, tinta marrom-escura, filetes duplos, sombras duras
          deslocadas (shadow offset como carimbo) e um vermelho de selo usado
          só no CTA. Crimson Pro nas manchetes lembra tipografia de rotativa;
          Work Sans segura o aparato de UI. É a única página do kit em tons de
          sépia — a cor aqui é literalmente o produto.
        </p>
      </GuideSection>
    </GuideLayout>
  );
}
