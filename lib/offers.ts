/**
 * PREÇOS PLACEHOLDER — a confirmar antes de qualquer uso real.
 * Centralizados aqui para troca em um único lugar.
 */
export const OFERTAS = {
  digitalMensal: {
    nome: "Digital Mensal",
    cortesiaDias: 60,
    depois: "R$ 39,90",
    depoisNum: 39.9,
  },
  digitalAnual: {
    nome: "Digital Anual",
    parcela: "R$ 9,90",
    parcelas: 12,
    ano1: "R$ 118,80",
    cheio: "R$ 478,80",
    cheioNum: 478.8,
    economiaAno1: "R$ 360,00",
    descontoPct: 75,
  },
  impresso7d: {
    nome: "Impresso 7 dias",
    promo: "R$ 44,90",
    promoMeses: 3,
    depois: "R$ 179,90",
    estados: ["RJ", "SP", "MG", "ES"] as const,
  },
} as const;

export const LEGAL = {
  lgpd: "Seus dados são tratados conforme a LGPD. Texto legal placeholder — sujeito a aprovação jurídica.",
  naoCobramos: "O GLOBO não cobra por telefone.",
  cancelamento: "Cancele quando quiser, sem multa, direto na sua conta.",
  seguranca: "Pagamento processado em ambiente seguro e criptografado.",
} as const;
