import type { Metadata } from "next";
import GuideLayout, { GuideSection } from "@/components/GuideLayout";

export const metadata: Metadata = {
  title: "Guia — Oferta âncora com urgência",
};

export default function Guide() {
  return (
    <GuideLayout
      slug="oferta-anual"
      titulo="Oferta âncora com urgência"
      angulo="Ancoragem de preço + escassez temporal"
      oferta="Digital Anual — 12x R$ 9,90 no 1º ano (de R$ 478,80)"
      stack={["Next.js 14", "Tailwind", "CSS puro (sem lib de motion)", "Playfair Display + Inter"]}
      eventos={[
        "lp_view { lp, variant }",
        "cta_click { lp, variant, cta, position: hero|final }",
        "micro_conversion { action: checkout_open }",
      ]}
    >
      <GuideSection titulo="O ângulo">
        <p>
          Ancoragem clássica de assinatura digital (padrão NYT/Economist): o
          preço cheio anual (R$ 478,80) aparece riscado antes do preço
          promocional, fazendo 12x R$ 9,90 parecer trivial. A headline converte
          o preço em custo diário (&quot;34 centavos por dia&quot;) — reframing
          que reduz a magnitude percebida — e a seção &quot;fazendo as
          contas&quot; reforça com três recortes do mesmo número.
        </p>
        <p>
          A urgência é <strong>honesta</strong>: o countdown mira o domingo da
          semana corrente às 23h59 (a promoção reancora semanalmente, prática
          comum em ofertas evergreen), em vez de um timer falso que zera e
          recomeça na mesma sessão. O copy diz explicitamente &quot;a oferta
          desta semana&quot;.
        </p>
      </GuideSection>

      <GuideSection titulo="Decisões de conversão">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Um único CTA (&quot;Garantir R$ 9,90/mês&quot;), repetido acima e
            abaixo da dobra. Verbo de posse/proteção, não &quot;assinar&quot; —
            variação B sugerida no código para A/B.
          </li>
          <li>
            Prova social (contagem de assinantes + avatares placeholder)
            imediatamente <em>antes</em> de cada botão.
          </li>
          <li>
            Reversão de risco colada ao CTA: cancelamento sem multa e &quot;O
            GLOBO não cobra por telefone&quot;.
          </li>
          <li>
            Zero navegação: sem header com links, sem footer com sitemap. A
            única saída é o CTA.
          </li>
          <li>
            Asterisco honesto no rodapé: número de assinantes e preços marcados
            como placeholder.
          </li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Técnica e performance">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Página quase toda estática; o único JS de interação é o countdown
            (setInterval de 1s) e o modal de checkout via{" "}
            <code>&lt;dialog&gt;</code> nativo — sem lib de modal.
          </li>
          <li>
            Motion 100% CSS (<code>fade-up</code> com delays escalonados,
            brilho no botão via gradiente em hover). Sem GSAP aqui de
            propósito: o peso não se justifica.
          </li>
          <li>
            O countdown renderiza zeros no servidor e hidrata no cliente,
            evitando mismatch de hidratação.
          </li>
          <li>
            Avatares: <code>picsum.photos</code> com seed estável, 48px,{" "}
            <code>loading=&quot;lazy&quot;</code>.
          </li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Tratamento visual">
        <p>
          Navy profundo com radial azul no topo + dourado âmbar: o código
          cromático de &quot;clube premium&quot;, deliberadamente diferente das
          outras nove páginas. Display serifada (Playfair Display) só em
          headlines e números de preço; corpo em Inter. O vermelho aparece uma
          única vez, no risco do preço cheio e no aviso de reancoragem — cor de
          perda reservada para a perda.
        </p>
      </GuideSection>
    </GuideLayout>
  );
}
