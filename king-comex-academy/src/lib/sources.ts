export interface SourceVersion { date: string; note: string; status: SourceStatus }
export type SourceStatus = "nao_verificado" | "verificado" | "desatualizado";
export interface Source { id: string; org: string; title: string; url: string; topics: string[] }
export interface SourceState { status: SourceStatus; history: SourceVersion[] }

export const SOURCES: Source[] = [
  { id: "rfb-normas", org: "Receita Federal", title: "Normas da Receita Federal (sistema normativo)", url: "https://normas.receita.fazenda.gov.br/", topics: ["legislação", "tributos", "habilitação"] },
  { id: "rfb-aduana", org: "Receita Federal", title: "Aduana e comércio exterior", url: "https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior", topics: ["despacho", "valoração", "RADAR"] },
  { id: "siscomex", org: "Portal Siscomex", title: "Portal Único Siscomex", url: "https://www.gov.br/siscomex/pt-br", topics: ["DUIMP", "catálogo", "LPCO"] },
  { id: "planalto", org: "Planalto", title: "Legislação federal", url: "https://www.planalto.gov.br/ccivil_03/", topics: ["leis", "decretos"] },
  { id: "gacc", org: "GACC China", title: "General Administration of Customs of China", url: "http://english.customs.gov.cn/", topics: ["exportador", "documentação China"] },
];

export const STATUS_LABEL: Record<SourceStatus, string> = {
  nao_verificado: "Não verificado",
  verificado: "Verificado (consulta registrada)",
  desatualizado: "Precisa revalidar",
};

export function addVersion(state: SourceState | undefined, status: SourceStatus, note: string, date: string): SourceState {
  return { status, history: [...(state?.history ?? []), { date, note, status }] };
}
