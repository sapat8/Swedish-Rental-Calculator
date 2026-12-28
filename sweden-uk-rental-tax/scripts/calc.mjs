#!/usr/bin/env node
// Swedish tax calculator for UK rental income (privatbostad, capital income).
// Rules (Skatteverket, house / owner-flat): standard deduction up to 40,000 SEK per year
// (pro-rated by months owned, split by ownership share, never above the rent) PLUS a deduction
// of 20% of the rent; tax 30% of the surplus. Actual costs are NOT deductible.
// Usage: node calc.mjs --rent 12000 --year 2024 [--months 12] [--share 100] [--rate 13.5]

export const RATES = {
  2020: 11.7981,
  2021: 11.8022,
  2022: 12.4669,
  2023: 13.1979,
  2024: 13.5045,
  2025: 12.9216,
  2026: 12.7936,
};

export const LAST_KNOWN_YEAR = 2026;

export const FIXED_DEDUCTION_SEK = 40000;
export const VARIABLE_DEDUCTION_RATE = 0.2;
export const CAPITAL_TAX_RATE = 0.3;

export function calculate({ rentGbp, months = 12, sharePct = 100, year, rate }) {
  const fx = rate ?? RATES[year] ?? (year >= 2020 && year <= 2040 ? RATES[LAST_KNOWN_YEAR] : undefined);
  if (!(fx > 0)) throw new Error(`No GBP/SEK rate for year ${year}; pass --rate`);
  if (!(sharePct > 0 && sharePct <= 100)) throw new Error('share must be in (0, 100]');
  if (!(months >= 1 && months <= 12)) throw new Error('months must be in [1, 12]');
  const share = sharePct / 100;

  const rentSek = rentGbp * fx * share;
  const standardDeduction = Math.min(FIXED_DEDUCTION_SEK * (months / 12) * share, rentSek);
  const rentDeduction = VARIABLE_DEDUCTION_RATE * rentSek;
  const deduction = Math.min(standardDeduction + rentDeduction, rentSek);
  const taxable = Math.max(0, rentSek - deduction);
  const swedishTax = taxable * CAPITAL_TAX_RATE;

  return { fx, rentSek, standardDeduction, rentDeduction, deduction, taxable, swedishTax };
}

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 2) out[argv[i].replace(/^--/, '')] = argv[i + 1];
  return out;
}

if (process.argv[1]?.endsWith('calc.mjs')) {
  const a = parseArgs(process.argv.slice(2));
  if (!a.rent) {
    console.error('Usage: node calc.mjs --rent <GBP> --year <YYYY> [--months <1-12>] [--share <pct>] [--rate <SEK per GBP>]');
    process.exit(1);
  }
  const r = calculate({
    rentGbp: Number(a.rent),
    months: Number(a.months ?? 12),
    sharePct: Number(a.share ?? 100),
    year: a.year ? Number(a.year) : undefined,
    rate: a.rate ? Number(a.rate) : undefined,
  });
  const f = (n) => Math.round(n).toLocaleString('en-US');
  console.log(`GBP/SEK rate:                ${r.fx}`);
  console.log(`Rent:                        ${f(r.rentSek)} SEK`);
  console.log(`Standard deduction:          ${f(r.standardDeduction)} SEK`);
  console.log(`20% of rent deduction:       ${f(r.rentDeduction)} SEK`);
  console.log(`Taxable surplus (Section 7.3): ${f(r.taxable)} SEK`);
  console.log(`Swedish tax @30%:            ${f(r.swedishTax)} SEK`);
}
