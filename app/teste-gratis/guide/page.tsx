import type { Metadata } from "next";
import GuideLayout, { GuideSection } from "@/components/GuideLayout";

export const metadata: Metadata = {
  title: "Guia — Teste grátis primeiro",
};

export default function Guide() {
  return (
    <GuideLayout
      slug="teste-gratis"
      titulo="Teste grátis primeiro"
      angulo="Reversão de risco / redução de barreira (trial > signup)"
      oferta="Digital Mensal — 60 dias de cortesia, depois R$ 39,90/mês"
      stack={["Next.js 14", "Tailwind", "details/summary nativo", "DM Sans"]}
      eventos={[
        "lp_view { lp, variant }",
        "form_start { form: email_trial, position }",
        "form_submit { form: email_trial, position }",
        "cta_click { cta, position: hero|final }",
        "micro_conversion { action: faq_open, question }",
      ]}
    >
      <GuideSection titulo="O ângulo">
        <p>
          Trials longos convertem melhor que assinatura direta em mídia porque
          deslocam a decisão para depois do hábito formado. A página inteira é
          uma máquina de remover objeções: &quot;de graça, de verdade&quot; na
          headline, &quot;sem cartão de crédito&quot; colado no campo de
          e-mail, e uma timeline de 3 passos que mostra <em>exatamente</em> o
          que acontece nos dias 1, 53 e 61 — incluindo o aviso por e-mail antes
          de qualquer cobrança.
        </p>
        <p>
          O formulário pede <strong>um único campo</strong> (e-mail) e o botão
          usa verbo de baixo risco (&quot;Começar&quot;, não
          &quot;Assinar&quot;). O preço pós-cortesia aparece sem esconder — a
          transparência é o argumento.
        </p>
      </GuideSection>

      <GuideSection titulo="Decisões de conversão">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Formulário e-mail-only inline no hero e repetido no CTA final; o
            estado de sucesso explica o próximo passo (link mágico, sem senha).
          </li>
          <li>
            <code>form_start</code> dispara no primeiro foco do campo — métrica
            de intenção separada do submit.
          </li>
          <li>
            FAQ com as 4 objeções reais de trial (cartão? esquecer de
            cancelar? preço depois? versão capada?), cada abertura rastreada
            como micro-conversão para revelar a objeção dominante.
          </li>
          <li>
            Prova social (nota nas lojas) imediatamente abaixo do formulário,
            não em seção separada.
          </li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Técnica e performance">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Zero imagens acima da dobra; os &quot;blobs&quot; decorativos são
            divs com <code>blur-3xl</code> — pesam nada e não causam layout
            shift.
          </li>
          <li>
            FAQ com <code>&lt;details&gt;/&lt;summary&gt;</code> nativo:
            acessível de graça, sem lib de acordeão, e o evento{" "}
            <code>onToggle</code> vira analytics.
          </li>
          <li>Sem GSAP/Three: a página mais leve do kit, de propósito — barreira zero também em performance.</li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Tratamento visual">
        <p>
          Anti-jornal deliberado: azul-céu claro, cantos muito arredondados
          (pills, cards 3xl), DM Sans geométrica e emojis como ícones. A
          estética diz &quot;produto de consumo amigável&quot;, não
          &quot;compromisso sério&quot; — coerente com o pitch de zero risco.
          Contraste direto com a LP de ancoragem (navy/dourado) e a de aversão
          à perda (preto/vermelho).
        </p>
      </GuideSection>
    </GuideLayout>
  );
}
