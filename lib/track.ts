type DataLayerEvent = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
  }
}

/**
 * Empurra eventos de conversão para o dataLayer (GTM-ready).
 * Eventos padronizados no kit:
 *  - lp_view            { lp, variant }
 *  - cta_click          { lp, variant, cta, position }
 *  - form_start         { lp, form }
 *  - form_submit        { lp, form }
 *  - micro_conversion   { lp, action, ...detalhe }
 */
export function track(event: string, params: DataLayerEvent = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
