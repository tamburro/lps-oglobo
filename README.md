# Kit de Landing Pages — Assinatura O GLOBO

10 landing pages de assinatura do jornal O GLOBO, cada uma testando um **ângulo de conversão comprovado** com tratamento visual próprio (layout, paleta, tipografia e motion não se repetem entre páginas). Protótipo de conversão / peça de portfólio — **não é produção**.

> Índice navegável em `/` · cada página tem um guia de construção em `/<slug>/guide`.

## As 10 páginas

| # | Rota | Ângulo de conversão | Oferta | Tratamento |
|---|------|---------------------|--------|------------|
| 01 | [`/oferta-anual`](app/oferta-anual/page.tsx) | Ancoragem de preço + escassez (countdown honesto) | Digital Anual 12x R$ 9,90 | Navy + dourado, Playfair Display |
| 02 | [`/teste-gratis`](app/teste-gratis/page.tsx) | Reversão de risco / trial > assinatura | Digital Mensal, 60 dias grátis | Azul claro, pills, DM Sans |
| 03 | [`/credibilidade`](app/credibilidade/page.tsx) | Prova social & autoridade (click triggers) | Digital Anual | P&B editorial, Libre Franklin + Source Serif |
| 04 | [`/o-que-voce-perde`](app/o-que-voce-perde/page.tsx) | Aversão à perda (manchetes tarjadas) | Digital Anual | Preto + vermelho, Lora + IBM Plex Mono |
| 05 | [`/habito-diario`](app/habito-diario/page.tsx) | Bundle de hábito (modelo NYT), dia que passa no scroll | Digital Mensal | Creme→índigo, Sora |
| 06 | [`/impresso`](app/impresso/page.tsx) | Local + tangível + pertencimento (seletor RJ/SP/MG/ES) | Impresso 7 dias | Sépia papel, Crimson Pro |
| 07 | [`/personalizada`](app/personalizada/page.tsx) | Personalização por interesse (página se adapta) | Digital Anual | Neutro + cor do interesse, Space Grotesk |
| 08 | [`/planos`](app/planos/page.tsx) | Clareza de preço, menos paralisia (toggle + recomendado) | 3 planos | SaaS clean, Figtree |
| 09 | [`/narrativa`](app/narrativa/page.tsx) | Storytelling imersivo → CTA no pico (GSAP + Three.js) | Digital Anual | Dark cinema, Fraunces |
| 10 | [`/cadastro`](app/cadastro/page.tsx) | Conversão suave: registration wall só de e-mail + nudge | Cadastro → Digital Anual | Template de artigo, Newsreader |

## Princípios aplicados em todas

- **1 meta por página**: um CTA dominante repetido acima e abaixo da dobra; zero navegação concorrente.
- **Prova social sempre colada ao CTA** (nunca em seção isolada).
- **Ancoragem e transparência de preço**: preço cheio riscado, transição promocional explícita.
- **Reversão de risco perto do formulário**: cancelamento fácil, LGPD placeholder, "O GLOBO não cobra por telefone".
- **Fricção mínima**: formulários capturam apenas e-mail; pagamento só depois do compromisso.
- **Honestidade**: countdown reancorado semanalmente e declarado, métricas marcadas como ilustrativas, reportagens fictícias declaradas, nenhum jornalista real inventado (retratos = picsum com seed estável).

## Instrumentação (GTM-ready)

Todos os eventos passam por [`lib/track.ts`](lib/track.ts) → `dataLayer.push`:

- `lp_view { lp, variant }`
- `cta_click { lp, variant, cta, position, ... }`
- `form_start` / `form_submit { form }`
- `micro_conversion { action, ... }` — toggles de interesse/estado/ciclo, progresso de leitura, paywall view, FAQ aberta etc.

Variações de copy/CTA levam `data-variant` (variante B sugerida em comentário no topo de cada página).

## Stack

- **Next.js 14 (App Router) + Tailwind** — todas as rotas estáticas; First Load JS ≈ 90 kB por página.
- **GSAP (ScrollTrigger)** e **Three.js** apenas em `/narrativa`, via import dinâmico (não entram no bundle das outras rotas); geometria 100% procedural, com fallback estático para `prefers-reduced-motion`.
- Motion das demais páginas em **CSS puro** (keyframes compartilhados em `globals.css`) — nenhuma lib de animação onde não se paga.
- Preços e textos legais centralizados em [`lib/offers.ts`](lib/offers.ts) — **placeholders a confirmar**.

## Rodando

```bash
npm install
npm run dev
```

## Avisos

Preços, números de assinantes, prêmios, depoimentos e textos legais são **placeholders ilustrativos** sujeitos a aprovação. As reportagens de `/narrativa` e `/cadastro` são fictícias, criadas para o protótipo.
