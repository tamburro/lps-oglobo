# lps_oglobo

Kit de 10 landing pages de assinatura do jornal O GLOBO. Protótipo de conversão / peça de portfólio — **não é produção**.

## Regras que não são deriváveis do código

- Todo copy on-page é em PT-BR. Preços e textos legais (LGPD) são placeholders a confirmar — nunca tratar como finais. Valores centralizados em `lib/offers.ts`.
- Cada LP é um ângulo de conversão distinto com tratamento visual próprio: **não reaproveitar layout, paleta, tipografia ou linguagem de motion entre páginas**. Fontes por página em `lib/fonts.ts`.
- Uma única meta por página: 1 CTA dominante, sem navegação concorrente ou links externos.
- Todo evento de conversão passa por `track()` (`lib/track.ts`) → `dataLayer.push` (GTM-ready). Variações de copy/CTA levam `data-variant` para A/B.
- Não inventar depoimentos, citações ou fotos de jornalistas reais. Retratos = picsum.photos com seed estável (`https://picsum.photos/seed/<x>/W/H`).
- Prova social sempre imediatamente antes/ao lado do CTA.
- Cada LP tem uma rota `/<slug>/guide` documentando o ângulo de CRO e as técnicas usadas.
