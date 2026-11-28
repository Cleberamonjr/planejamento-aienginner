// Calculadora educacional. Todas as alíquotas são HIPOTÉTICAS até validação oficial.
export interface CalcItem {
  id: string;
  name: string;
  ncm: string;
  qty: number;
  unitPriceFob: number; // moeda estrangeira
  weightKg: number;
  ii: number; // %
  ipi: number;
  pis: number;
  cofins: number;
  salePriceUnitBRL: number;
}

export interface CalcParams {
  currency: string;
  fxRate: number; // BRL por 1 unidade da moeda
  freight: number; // moeda estrangeira, total
  insurance: number; // moeda estrangeira, total
  icms: number; // %
  customsExpensesBRL: number; // despesas que entram na base do ICMS (hipótese do aluno)
  otherExpensesBRL: number; // despesas fora da base (frete interno, despachante...)
}

export interface ItemResult {
  id: string;
  name: string;
  fobBRL: number;
  freightBRL: number;
  insuranceBRL: number;
  customsValue: number;
  ii: number;
  ipi: number;
  pis: number;
  cofins: number;
  icmsBase: number;
  icms: number;
  expenses: number;
  totalTaxes: number;
  totalCost: number;
  unitCost: number;
  costPerKg: number;
  margin: number | null; // fração
}

export interface CalcResult {
  items: ItemResult[];
  totals: Omit<ItemResult, "id" | "name" | "unitCost" | "costPerKg" | "margin"> & {
    qty: number;
    weightKg: number;
    avgCostPerKg: number;
  };
}

const r2 = (n: number) => Math.round(n * 100) / 100;

export function calculate(items: CalcItem[], p: CalcParams): CalcResult {
  if (!items.length || !Number.isFinite(p.fxRate) || p.fxRate <= 0 || !Number.isFinite(p.icms) || p.icms < 0 || p.icms >= 100) throw new RangeError("Câmbio ou ICMS inválido.");
  for (const n of [p.freight,p.insurance,p.customsExpensesBRL,p.otherExpensesBRL]) if (!Number.isFinite(n) || n < 0) throw new RangeError("Despesa inválida.");
  for (const i of items) {
    if (!Number.isInteger(i.qty) || i.qty <= 0 || !Number.isFinite(i.unitPriceFob) || i.unitPriceFob <= 0 || !Number.isFinite(i.weightKg) || i.weightKg <= 0) throw new RangeError("Quantidade, preço ou peso inválido.");
    for (const n of [i.ii,i.ipi,i.pis,i.cofins,i.salePriceUnitBRL]) if (!Number.isFinite(n) || n < 0) throw new RangeError("Alíquota ou preço inválido.");
  }
  const totalFob = items.reduce((s, i) => s + i.qty * i.unitPriceFob, 0);
  const results: ItemResult[] = items.map((i) => {
    const fob = i.qty * i.unitPriceFob;
    const share = totalFob > 0 ? fob / totalFob : 0;
    const fobBRL = fob * p.fxRate;
    const freightBRL = p.freight * share * p.fxRate;
    const insuranceBRL = p.insurance * share * p.fxRate;
    const customsValue = fobBRL + freightBRL + insuranceBRL;
    const ii = customsValue * (i.ii / 100);
    const ipi = (customsValue + ii) * (i.ipi / 100);
    const pis = customsValue * (i.pis / 100);
    const cofins = customsValue * (i.cofins / 100);
    const customsExp = p.customsExpensesBRL * share;
    const preBase = customsValue + ii + ipi + pis + cofins + customsExp;
    const icmsRate = p.icms / 100;
    // ICMS "por dentro": o próprio imposto integra sua base.
    const icmsBase = icmsRate < 1 ? preBase / (1 - icmsRate) : preBase;
    const icms = icmsBase * icmsRate;
    const expenses = customsExp + p.otherExpensesBRL * share;
    const totalTaxes = ii + ipi + pis + cofins + icms;
    const totalCost = customsValue + totalTaxes + expenses;
    const unitCost = i.qty > 0 ? totalCost / i.qty : 0;
    const costPerKg = i.weightKg > 0 ? totalCost / i.weightKg : 0;
    const margin = i.salePriceUnitBRL > 0 ? (i.salePriceUnitBRL - unitCost) / i.salePriceUnitBRL : null;
    return { id: i.id, name: i.name, fobBRL, freightBRL, insuranceBRL, customsValue, ii, ipi, pis, cofins, icmsBase, icms, expenses, totalTaxes, totalCost, unitCost, costPerKg, margin };
  });
  const sum = (k: keyof ItemResult) => results.reduce((s, r) => s + (Number(r[k]) || 0), 0);
  const weightKg = items.reduce((s, i) => s + i.weightKg, 0);
  const totalCost = sum("totalCost");
  return {
    items: results,
    totals: {
      fobBRL: sum("fobBRL"), freightBRL: sum("freightBRL"), insuranceBRL: sum("insuranceBRL"),
      customsValue: sum("customsValue"), ii: sum("ii"), ipi: sum("ipi"), pis: sum("pis"), cofins: sum("cofins"),
      icmsBase: sum("icmsBase"), icms: sum("icms"), expenses: sum("expenses"), totalTaxes: sum("totalTaxes"),
      totalCost, qty: items.reduce((s, i) => s + i.qty, 0), weightKg,
      avgCostPerKg: weightKg > 0 ? totalCost / weightKg : 0,
    },
  };
}

export const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const round2 = r2;

export const DEFAULT_PARAMS: CalcParams = {
  currency: "CNY", fxRate: 0.75, freight: 300, insurance: 20, icms: 18, customsExpensesBRL: 200, otherExpensesBRL: 600,
};

export const DEFAULT_ITEMS: CalcItem[] = [
  { id: "relogios", name: "Relógios quartz", ncm: "a classificar", qty: 145, unitPriceFob: 1603 / 145, weightKg: 11, ii: 10, ipi: 10, pis: 2, cofins: 10, salePriceUnitBRL: 59.9 },
  { id: "brincos", name: "Brincos latão banhado a ouro", ncm: "a classificar", qty: 200, unitPriceFob: 6.5, weightKg: 1.5, ii: 10, ipi: 10, pis: 2, cofins: 10, salePriceUnitBRL: 29.9 },
  { id: "colares", name: "Colares cobre banhado a ródio", ncm: "a classificar", qty: 80, unitPriceFob: 12, weightKg: 2.5, ii: 10, ipi: 10, pis: 2, cofins: 10, salePriceUnitBRL: 49.9 },
];
