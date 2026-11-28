export type Mode = "sozinho" | "apoio" | "terceirizado";
export interface Step { id: string; title: string; mode: Mode; cost: number; validated: boolean; note: string }

export const MODE_LABEL: Record<Mode, string> = { sozinho: "Faço sozinho", apoio: "Com apoio profissional", terceirizado: "Terceirizado" };

// Custos são exemplos editáveis, sem valor de referência oficial.
export const DEFAULT_STEPS: Step[] = [
  { id: "empresa", title: "Estrutura da empresa e CNAE", mode: "apoio", cost: 0, validated: false, note: "" },
  { id: "habilitacao", title: "Habilitação (RADAR)", mode: "apoio", cost: 0, validated: false, note: "A validar na Receita Federal" },
  { id: "representacao", title: "Representação / despachante", mode: "terceirizado", cost: 0, validated: false, note: "A validar" },
  { id: "fornecedor", title: "Negociação e verificação do fornecedor", mode: "sozinho", cost: 0, validated: false, note: "" },
  { id: "ncm", title: "Classificação NCM", mode: "apoio", cost: 0, validated: false, note: "" },
  { id: "frete", title: "Frete e seguro", mode: "terceirizado", cost: 0, validated: false, note: "" },
  { id: "declaracao", title: "Registro da declaração", mode: "terceirizado", cost: 0, validated: false, note: "" },
  { id: "nfe", title: "NF-e de entrada e recebimento", mode: "apoio", cost: 0, validated: false, note: "" },
];

export const autonomyScore = (steps: Step[]) =>
  steps.length ? steps.reduce((s, x) => s + (x.mode === "sozinho" ? 1 : x.mode === "apoio" ? 0.5 : 0), 0) / steps.length : 0;
