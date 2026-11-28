// Laboratório fictício: validação cruzada invoice x packing list. Consequências são SIMULADAS.
export interface InvoiceLine { id: string; description: string; qty: number; unitPrice: number; netKg: number }
export interface Invoice { number: string; currency: string; incoterm: string; declaredTotal: number; lines: InvoiceLine[] }
export interface PackingLine { id: string; description: string; qty: number; netKg: number; grossKg: number }
export interface PackingList { invoiceRef: string; currency: string; declaredNetKg: number; packages: number; lines: PackingLine[] }
export interface LabScenario { id: string; title: string; expectedCurrency: string; invoice: Invoice; packing: PackingList }

export interface Issue { code: string; severity: "erro" | "alerta"; message: string; consequence: string }

const near = (a: number, b: number, tol = 0.01) => Math.abs(a - b) <= tol;

export function validateDocs(s: Pick<LabScenario, "expectedCurrency" | "invoice" | "packing">): Issue[] {
  const { invoice: inv, packing: pl } = s;
  const issues: Issue[] = [];
  const invalid = (n: number) => !Number.isFinite(n) || n < 0;
  const issue = (message: string) => issues.push({code:"DADOS_INVALIDOS",severity:"erro",message,consequence:"Simulação: corrigir antes de registrar."});
  if (!inv.number.trim() || !inv.currency.trim() || !inv.incoterm.trim()) issue("Identificação, moeda e condição comercial devem ser informadas.");
  if (!Number.isInteger(pl.packages) || pl.packages <= 0) issue("Quantidade de volumes inválida.");
  if (invalid(inv.declaredTotal) || invalid(pl.declaredNetKg)) issue("Totais inválidos.");
  for (const l of inv.lines) if (!Number.isInteger(l.qty) || l.qty <= 0 || invalid(l.unitPrice) || invalid(l.netKg)) issue("Linha de invoice inválida: "+l.description);
  for (const l of pl.lines) if (!Number.isInteger(l.qty) || l.qty <= 0 || invalid(l.netKg) || invalid(l.grossKg)) issue("Linha de packing list inválida: "+l.description);
  for (const l of pl.lines) if (!inv.lines.some(x=>x.id===l.id)) issue("Item sem correspondência na invoice: "+l.description);
  if (new Set(inv.lines.map(x=>x.id)).size!==inv.lines.length || new Set(pl.lines.map(x=>x.id)).size!==pl.lines.length) issue("Identificadores duplicados.");
  const invSum = inv.lines.reduce((t, l) => t + l.qty * l.unitPrice, 0);
  if (!near(invSum, inv.declaredTotal, 0.05))
    issues.push({ code: "VALOR_TOTAL", severity: "erro", message: `Soma das linhas da invoice (${invSum.toFixed(2)}) difere do total declarado (${inv.declaredTotal.toFixed(2)}).`, consequence: "Simulação: valor aduaneiro inconsistente; o despacho fictício fica em exigência até retificação." });
  if (inv.currency !== s.expectedCurrency)
    issues.push({ code: "MOEDA_INVOICE", severity: "erro", message: `Moeda da invoice (${inv.currency}) diferente da moeda negociada (${s.expectedCurrency}).`, consequence: "Simulação: conversão cambial incorreta altera toda a base de cálculo." });
  if (pl.currency && pl.currency !== inv.currency)
    issues.push({ code: "MOEDA_PL", severity: "alerta", message: `Packing list indica moeda ${pl.currency}, invoice indica ${inv.currency}.`, consequence: "Simulação: divergência documental gera pedido de esclarecimento ao importador fictício." });
  if (pl.invoiceRef.trim() !== inv.number.trim())
    issues.push({ code: "REFERENCIA", severity: "alerta", message: `Packing list referencia "${pl.invoiceRef}", invoice é "${inv.number}".`, consequence: "Simulação: documentos não vinculados; conferência manual atrasa a liberação." });
  inv.lines.forEach((l) => {
    const p = pl.lines.find((x) => x.id === l.id);
    if (!p) {
      issues.push({ code: "LINHA_AUSENTE", severity: "erro", message: `Item "${l.description}" não consta no packing list.`, consequence: "Simulação: carga sem correspondência documental é separada para conferência física." });
      return;
    }
    if (p.qty !== l.qty)
      issues.push({ code: "QUANTIDADE", severity: "erro", message: `"${l.description}": invoice ${l.qty} un. x packing list ${p.qty} un.`, consequence: "Simulação: divergência de quantidade leva a conferência física e possível retificação." });
    if (!near(p.netKg, l.netKg, 0.01))
      issues.push({ code: "PESO_LINHA", severity: "alerta", message: `"${l.description}": peso líquido ${l.netKg} kg na invoice x ${p.netKg} kg no packing list.`, consequence: "Simulação: rateio de frete por peso fica distorcido." });
    if (p.grossKg < p.netKg)
      issues.push({ code: "BRUTO_MENOR", severity: "erro", message: `"${p.description}": peso bruto menor que o líquido.`, consequence: "Simulação: documento tecnicamente impossível, rejeitado na conferência." });
  });
  const invQty = inv.lines.reduce((t, l) => t + l.qty, 0);
  const plQty = pl.lines.reduce((t, l) => t + l.qty, 0);
  if (invQty !== plQty)
    issues.push({ code: "QTD_TOTAL", severity: "erro", message: `Quantidade total: invoice ${invQty} x packing list ${plQty}.`, consequence: "Simulação: totais não fecham; despacho fictício interrompido." });
  const plNet = pl.lines.reduce((t, l) => t + l.netKg, 0);
  if (!near(plNet, pl.declaredNetKg, 0.01))
    issues.push({ code: "PESO_TOTAL", severity: "erro", message: `Soma dos pesos líquidos do packing list (${plNet.toFixed(2)} kg) difere do declarado (${pl.declaredNetKg} kg).`, consequence: "Simulação: peso declarado inconsistente com a carga; pesagem obrigatória no cenário." });
  return issues;
}

export const SCENARIOS: LabScenario[] = [
  {
    id: "relogios",
    title: "Relógios quartz — 145 un., 11 kg, 1.603 RMB",
    expectedCurrency: "CNY",
    invoice: {
      number: "KC-INV-2026-001", currency: "CNY", incoterm: "FOB",
      declaredTotal: 1603,
      lines: [
        { id: "r1", description: "Relógio quartz modelo A", qty: 95, unitPrice: 11, netKg: 7.2 },
        { id: "r2", description: "Relógio quartz modelo B", qty: 50, unitPrice: 11.16, netKg: 3.8 },
      ],
    },
    packing: {
      invoiceRef: "KC-INV-2026-001", currency: "USD", declaredNetKg: 11, packages: 2,
      lines: [
        { id: "r1", description: "Relógio quartz modelo A", qty: 95, netKg: 7.2, grossKg: 8 },
        { id: "r2", description: "Relógio quartz modelo B", qty: 48, netKg: 3.8, grossKg: 4.3 },
      ],
    },
  },
  {
    id: "semijoias",
    title: "Semijoias latão/cobre banhadas a ouro e ródio",
    expectedCurrency: "CNY",
    invoice: {
      number: "KC-INV-2026-002", currency: "CNY", incoterm: "FOB",
      declaredTotal: 2300,
      lines: [
        { id: "s1", description: "Brinco latão banhado a ouro", qty: 200, unitPrice: 6.5, netKg: 1.5 },
        { id: "s2", description: "Colar cobre banhado a ródio", qty: 80, unitPrice: 12, netKg: 2.5 },
      ],
    },
    packing: {
      invoiceRef: "KC-INV-2026-002", currency: "CNY", declaredNetKg: 4, packages: 1,
      lines: [
        { id: "s1", description: "Brinco latão banhado a ouro", qty: 200, netKg: 1.5, grossKg: 1.8 },
        { id: "s2", description: "Colar cobre banhado a ródio", qty: 80, netKg: 2.5, grossKg: 2.9 },
      ],
    },
  },
];
