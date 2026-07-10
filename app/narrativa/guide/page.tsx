import type { Metadata } from "next";
import GuideLayout, { GuideSection } from "@/components/GuideLayout";

export const metadata: Metadata = {
  title: "Guia — Editorial imersivo",
};

export default function Guide() {
  return (
    <GuideLayout
      slug="narrativa"
      titulo="Editorial imersivo (scrollytelling)"
      angulo="Storytelling imersivo → conversão no pico de engajamento"
      oferta="Digital Anual — 12x R$ 9,90 no 1º ano"
      stack={["Next.js 14", "GSAP ScrollTrigger (pin/scrub)", "Three.js procedural", "Fraunces + Archivo"]}
      eventos={[
        "lp_view { lp, variant }",
        "micro_conversion { action: story_progress, pct: 25|50|75 }",
        "micro_conversion { action: paywall_view }",
        "cta_click { cta: 'Continuar lendo — assinar', position: paywall }",
      ]}
    >
      <GuideSection titulo="O ângulo">
        <p>
          O padrão &quot;Snow Fall&quot; aplicado a aquisição: uma reportagem
          fictícia (rios enterrados do Rio subindo) se desenrola no scroll com
          tensão crescente e <strong>corta exatamente no clímax</strong> — a
          revelação da data fica atrás do paywall. O CTA chega no momento de
          maior custo de desistência, quando o leitor já investiu ~68% da
          história. O sunk cost vira argumento explícito: &quot;Você leu 68%
          desta história. A parte que muda tudo é a que falta.&quot;
        </p>
        <p>
          O card ainda fecha o loop editorial: &quot;reportagens assim custam
          caro; quem paga é o assinante&quot; — a assinatura como continuação
          natural da própria história.
        </p>
      </GuideSection>

      <GuideSection titulo="Técnicas de GSAP">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Barra de progresso de leitura</strong> com{" "}
            <code>scrub</code> sobre a extensão da história — devolve senso de
            avanço (e alimenta os eventos de 25/50/75%).
          </li>
          <li>
            <strong>Hero que afunda</strong>: o título ganha{" "}
            <code>yPercent</code> e fade conforme a rolagem — o leitor
            literalmente mergulha.
          </li>
          <li>
            <strong>Capítulos</strong> com reveal em <code>stagger</code> e
            imagens em parallax (<code>yPercent −12→12</code>, container com
            overflow oculto para não vazar layout).
          </li>
          <li>
            <strong>Seção pinada de tensão</strong>: <code>pin + scrub</code>{" "}
            por 220% de viewport; as três frases do clímax acendem uma a uma —
            o ritmo da revelação é controlado pelo próprio dedo do leitor.
          </li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Three.js e performance">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Hero em Three.js 100% procedural: ~4 mil pontos ondulando como
            lençol d&apos;água (três senóides sobrepostas), additive blending,
            fog exponencial. Nenhum asset externo.
          </li>
          <li>
            Carregado com <code>next/dynamic</code> (ssr: false): GSAP e Three
            só entram no bundle desta rota, via import dinâmico dentro do{" "}
            <code>useEffect</code>.
          </li>
          <li>
            Pixel ratio limitado a 1.5, <code>powerPreference:
            low-power</code>, render pausado via IntersectionObserver quando o
            hero sai da tela, e dispose completo no unmount.
          </li>
          <li>
            <code>prefers-reduced-motion</code>: sem Three e sem ScrollTrigger —
            a página vira um longform estático perfeitamente legível (o
            conteúdo nunca depende da animação para existir).
          </li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Decisões de conversão">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            O texto pós-clímax se dissolve com <code>mask-image</code> — o
            leitor vê que a história continua (não é blefe), mas não consegue
            lê-la.
          </li>
          <li>Um único CTA em toda a página: nada compete com a história até o paywall.</li>
          <li>
            Honestidade: rodapé declara que a reportagem é fictícia e criada
            para o protótipo.
          </li>
        </ul>
      </GuideSection>
    </GuideLayout>
  );
}
