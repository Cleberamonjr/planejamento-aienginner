// Professor contextual DETERMINÍSTICO: respostas fixas por palavra-chave. Não é IA.
import { MODULES } from "./curriculum";

interface Entry { keys: string[]; answer: string; moduleId: string }

const KB: Entry[] = [
  { keys: ["incoterm", "fob", "cif", "exw", "cfr"], moduleId: "m05", answer: "Incoterms definem custos e riscos. Em FOB o comprador paga o frete internacional; em CIF o vendedor inclui frete e seguro. Isso muda o que você soma ao valor aduaneiro na calculadora." },
  { keys: ["icms", "por dentro"], moduleId: "m10", answer: "ICMS por dentro: base = (valor aduaneiro + II + IPI + PIS + COFINS + despesas na base) ÷ (1 − alíquota). Ex.: 665 ÷ 0,8 = 831,25. Alíquotas do app são hipotéticas." },
  { keys: ["ipi", "ii", "pis", "cofins", "tributo", "imposto"], moduleId: "m10", answer: "No modelo didático: II sobre o valor aduaneiro; IPI sobre valor aduaneiro + II; PIS/COFINS sobre o valor aduaneiro. Bases e alíquotas reais dependem da norma vigente e da NCM — valide na Receita Federal." },
  { keys: ["ncm", "classifica"], moduleId: "m08", answer: "A NCM tem 8 dígitos e segue regras gerais de interpretação e notas. Para semijoias, material (latão, cobre) e banho (ouro, ródio) são relevantes; relógios ficam em outro capítulo. Não presuma a NCM pelo nome comercial." },
  { keys: ["radar", "habilita"], moduleId: "m03", answer: "A habilitação permite operar no Siscomex. Modalidades e limites devem ser verificados nas normas da Receita Federal. No app, o status fica 'a validar'." },
  { keys: ["packing", "invoice", "divergên", "divergen", "peso", "quantidade"], moduleId: "m06", answer: "Quantidade, descrição, moeda, referência e pesos precisam bater entre invoice e packing list. Use o Laboratório: ele aponta divergências e mostra consequências simuladas." },
  { keys: ["duimp", "di ", "declaração"], moduleId: "m12", answer: "A DUIMP integra catálogo, LPCO e tributos num fluxo único. Este app não transmite nada: toda declaração aqui é fictícia." },
  { keys: ["lpco", "catálogo", "catalogo", "anuente"], moduleId: "m11", answer: "LPCO = licenças, permissões, certificados e outros exigidos por anuentes. Verifique no Portal Siscomex se seu produto exige." },
  { keys: ["frete", "seguro", "courier", "aéreo", "aereo"], moduleId: "m07", answer: "Para cargas pequenas (ex.: 11 kg) avalie aéreo/courier. Compare custo total. Na calculadora, frete e seguro são rateados pelo valor FOB de cada item." },
  { keys: ["valora", "valor aduaneiro"], moduleId: "m09", answer: "O método principal é o valor de transação. No simulador: (FOB + frete + seguro) × câmbio, como hipótese didática." },
  { keys: ["multa", "penalidade"], moduleId: "m13", answer: "Este app não informa valores de multa. Penalidades dependem da legislação vigente: consulte a Receita Federal e um profissional habilitado." },
  { keys: ["margem", "custo unit", "lucro"], moduleId: "m15", answer: "Margem preliminar = (preço de venda − custo unitário) ÷ preço de venda. É preliminar porque usa alíquotas hipotéticas e custos estimados." },
  { keys: ["nf-e", "nota fiscal", "recebimento"], moduleId: "m14", answer: "Após o desembaraço, emite-se NF-e de entrada com dados da declaração. No recebimento, confira volumes contra packing list e NF-e." },
  { keys: ["despacho", "canal", "conferência", "conferencia"], moduleId: "m13", answer: "Após o registro, a declaração passa por gerenciamento de risco para conferência documental, física ou dispensa. Verifique critérios atuais na norma." },
];

export interface ProfessorReply { text: string; moduleId: string | null; matched: boolean }

export function askProfessor(question: string, contextModuleId?: string): ProfessorReply {
  const text = question.toLowerCase();
  let best: Entry | null = null;
  let bestScore = 0;
  for (const e of KB) {
    let score = e.keys.reduce((s, k) => s + (text.includes(k) ? 2 : 0), 0);
    if (score > 0 && e.moduleId === contextModuleId) score += 1;
    if (score > bestScore) { best = e; bestScore = score; }
  }
  if (best) return { text: best.answer, moduleId: best.moduleId, matched: true };
  const ctx = MODULES.find((m) => m.id === contextModuleId);
  if (ctx) return { text: `Não tenho resposta pronta para isso. No contexto de "${ctx.title}": ${ctx.summary} Revise as aulas do módulo e as fontes oficiais.`, moduleId: ctx.id, matched: false };
  return { text: "Não tenho resposta pronta. Tente palavras como: Incoterm, NCM, ICMS, packing list, DUIMP, frete, margem.", moduleId: null, matched: false };
}
