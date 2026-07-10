import type { Metadata } from "next";
import GuideLayout, { GuideSection } from "@/components/GuideLayout";

export const metadata: Metadata = {
  title: "Guia — Cadastro como conversão suave",
};

export default function Guide() {
  return (
    <GuideLayout
      slug="cadastro"
      titulo="Cadastro como conversão suave"
      angulo="Soft conversion / registration wall (pré-paywall dinâmico)"
      oferta="Cadastro grátis (e-mail) → nudge para Digital Anual"
      stack={["Next.js 14", "Tailwind", "Estado React (wall → unlock → nudge)", "Newsreader + Inter Tight"]}
      eventos={[
        "lp_view + micro_conversion { action: wall_view }",
        "form_start / form_submit { form: registro_email }",
        "micro_conversion { action: soft_conversion }",
        "micro_conversion { action: nudge_view }",
        "cta_click { cta, position: wall|nudge|fim_artigo }",
      ]}
    >
      <GuideSection titulo="O ângulo">
        <p>
          O modelo de funil em dois tempos usado por NYT, Washington Post e
          Globo: antes do paywall duro, um <em>registration wall</em> captura o
          e-mail em troca de valor imediato (1 reportagem completa por mês).
          O cadastro é a conversão primária da página — cria o relacionamento,
          alimenta a newsletter e permite paywall dinâmico personalizado
          depois. A venda vem no segundo tempo, com o leitor já dentro.
        </p>
        <p>
          A página é um artigo real na aparência: o leitor cai numa
          reportagem (fictícia, declarada no rodapé), lê três parágrafos que
          criam a pergunta, e o texto seguinte aparece desfocado sob o muro —
          prova de que a continuação existe.
        </p>
      </GuideSection>

      <GuideSection titulo="O fluxo completo (na própria página)">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Antes:</strong> muro com campo único de e-mail, promessa
            clara (&quot;1 reportagem completa por mês, grátis&quot;) e
            microcopy LGPD + newsletter com opt-out.
          </li>
          <li>
            <strong>Depois do submit:</strong> o artigo desbloqueia na hora
            (recompensa instantânea) e dois nudges de assinatura aparecem — uma
            barra fixa discreta no topo e um cartão no fim do texto
            (&quot;sua próxima grátis chega em 30 dias; assinando, você não
            espera&quot;).
          </li>
          <li>
            <strong>No checkout:</strong> o e-mail capturado seguiria
            preenchido — funil encurtado.
          </li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Decisões de conversão">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Um único campo. Cada campo extra em registration walls derruba a
            taxa de forma mensurável; nome, senha e CPF ficam para depois.
          </li>
          <li>
            O nudge não interrompe: quem cadastrou lê o artigo inteiro sem
            modal na cara — a barra fica visível mas não bloqueia. Assinatura
            por atração, não por chantagem dupla.
          </li>
          <li>
            Teaser com <code>blur + mask-image</code> e{" "}
            <code>select-none</code>: mostra a forma do que falta sem entregar
            o conteúdo.
          </li>
          <li>
            Eventos separam <code>soft_conversion</code> (cadastro) de{" "}
            <code>cta_click</code> de assinatura — os dois estágios do funil
            medidos de forma independente.
          </li>
        </ul>
      </GuideSection>

      <GuideSection titulo="Tratamento visual">
        <p>
          A única página do kit que não parece landing page — parece o
          produto: template de artigo com capitular, serifada de leitura
          (Newsreader), byline e filetes. O muro usa a linguagem de UI do
          jornal (Inter Tight, azul institucional) para soar como recurso do
          site, não como banner de marketing. A confiança do contexto editorial
          é o que faz o wall converter.
        </p>
      </GuideSection>
    </GuideLayout>
  );
}
