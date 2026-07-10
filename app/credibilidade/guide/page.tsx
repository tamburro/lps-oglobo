import type { Metadata } from "next";
import GuideLayout, { GuideSection } from "@/components/GuideLayout";

export const metadata: Metadata = {
  title: "Guia — Prova social & autoridade",
};

export default function Guide() {
  return (
    <GuideLayout
      slug="credibilidade"
      titulo="Prova social & autoridade"
      angulo="Credibilidade empilhada (click triggers) antes de cada CTA"
      oferta="Digital Anual — 12x R$ 9,90 no 1º ano"
      stack={["Next.js 14", "Tailwind", "Marquee CSS", "Libre Franklin + Source Serif 4"]}
      eventos={[
        "lp_view { lp, variant }",
        "cta_click { cta, position: hero|final }",
      ]}
    >
      <GuideSection titulo="O ângulo">
        <p>
          Para um jornal centenário, o maior ativo de conversão é a própria
          instituição. A página empilha quatro camadas de prova — números
          (100 anos, assinantes, prêmios), processo editorial (as &quot;três
          portas&quot;), pessoas (colunistas) e um depoimento — e posiciona um
          CTA imediatamente depois de cada pico de credibilidade. É o padrão
          &quot;click trigger&quot;: o botão nunca aparece sem um motivo de
          confiança encostado nele.
        </p>
        <p>
          A headline (&quot;Quando é sério, o Brasil confere aqui&quot;) vende
          autoridade como benefício pessoal: assinar = citar a fonte, não o
          agregador.
        </p>
      </GuideSection>

      <GuideSection titulo="Decisões de conversão">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Barra de números entre a headline e o primeiro CTA — o leitor
            atravessa a prova para chegar ao botão.
          </li>
          <li>
            Marquee de prêmios como interstício de autoridade entre hero e
            argumento editorial.
          </li>
          <li>
            Colunistas apresentados por <em>editoria</em> (Política, Economia,
            Rio, Cultura), não por nome: nenhum jornalista real é inventado;
            retratos são picsum em grayscale marcados como placeholder.
          </li>
          <li>
            Depoimento único e curto, também rotulado placeholder — honestidade
            que preserva a tese da página (credibilidade).
          </li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Técnica e performance">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Marquee em CSS puro (keyframe compartilhado <code>marquee</code>,
            lista duplicada para loop perfeito) — sem lib.
          </li>
          <li>
            Única página do kit com fotos acima de 100px; todas{" "}
            <code>loading=&quot;lazy&quot;</code>, grayscale via picsum +
            filtro CSS.
          </li>
          <li>Sem motion de entrada: a estética de jornal pede estabilidade, não animação.</li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Tratamento visual">
        <p>
          Linguagem de primeira página de jornal: papel off-white, preto
          absoluto, filetes duplos de masthead, colunas divididas por hairlines
          e retratos em preto e branco. Serifa (Source Serif 4) para tudo que é
          editorial; Libre Franklin condensada em caps para o aparato de UI —
          o mesmo contraste tipográfico de um impresso real.
        </p>
      </GuideSection>
    </GuideLayout>
  );
}
