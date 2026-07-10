import type { Metadata } from "next";
import GuideLayout, { GuideSection } from "@/components/GuideLayout";

export const metadata: Metadata = {
  title: "Guia — O que você deixa de saber",
};

export default function Guide() {
  return (
    <GuideLayout
      slug="o-que-voce-perde"
      titulo="O que você deixa de saber"
      angulo="Aversão à perda (loss aversion)"
      oferta="Digital Anual — 12x R$ 9,90 no 1º ano"
      stack={["Next.js 14", "Tailwind", "Lora + IBM Plex Mono", "CSS puro"]}
      eventos={[
        "lp_view { lp, variant }",
        "cta_click { cta: 'Parar de perder', position: final }",
      ]}
    >
      <GuideSection titulo="O ângulo">
        <p>
          Perder dói cerca de duas vezes mais do que ganhar agrada (Kahneman &
          Tversky) — e esta página inteira é construída sobre isso. Em vez de
          listar benefícios, ela mostra a <em>forma</em> da informação que o
          não-assinante não vê: manchetes reais na estrutura, com os trechos
          decisivos cobertos por tarjas. O leitor sente o contorno exato do que
          está perdendo.
        </p>
        <p>
          Dois dispositivos reforçam a perda em tempo real: o contador
          (&quot;desde que você abriu esta página, a redação publicou N novos
          conteúdos&quot;) e a seção &quot;o custo de não saber&quot;, que
          converte a perda informacional em perda prática — dinheiro, decisão,
          argumento. O CTA fecha o frame: <strong>&quot;Parar de
          perder&quot;</strong>, não &quot;assinar&quot;.
        </p>
      </GuideSection>

      <GuideSection titulo="Decisões de conversão">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Tarjas com <code>text-transparent</code> + <code>select-none</code>{" "}
            e <code>aria-label</code> descritivo: o efeito é visual, mas leitores
            de tela recebem &quot;trecho exclusivo para assinantes&quot;.
          </li>
          <li>
            Honestidade estrutural: manchetes marcadas como ilustrativas e a
            nota de que, em produção, o bloco puxaria as exclusivas reais do
            dia via API — o que tornaria o ângulo ainda mais forte.
          </li>
          <li>
            O manifesto (&quot;quem paga essa conta é o assinante&quot;)
            transforma o preço em argumento de independência — objeção de preço
            respondida sem tabela.
          </li>
          <li>Um único CTA, no fim, depois da tensão máxima — página de convicção, não de comparação.</li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Técnica e performance">
        <ul className="list-disc space-y-2 pl-5">
          <li>Zero imagens. A página inteira é tipografia — LCP é o próprio H1.</li>
          <li>
            O contador usa um <code>setInterval</code> de 45s; ritmo declarado
            como ilustrativo no rodapé (urgência sem mentira).
          </li>
          <li>
            Tarjas são texto real medido pelo próprio conteúdo — nada de
            larguras mágicas, nada quebra em telas estreitas.
          </li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Tratamento visual">
        <p>
          Preto quase absoluto, serifa editorial (Lora) em pesos médios e mono
          (IBM Plex) para o aparato de sistema — a estética de documento
          confidencial. O vermelho é a única cor e aparece apenas onde há
          perda ou ação. Nenhuma animação de entrada: o tom grave pede página
          parada, como um comunicado.
        </p>
      </GuideSection>
    </GuideLayout>
  );
}
