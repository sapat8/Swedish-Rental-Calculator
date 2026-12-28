---
name: sweden-uk-rental-tax
description: "Guides a Swedish tax resident through taxes on UK rental property income (UK Self Assessment, Non-Resident Landlord Scheme, Swedish INK1 declaration, foreign tax credit). Use when someone living in Sweden rents out UK property. Triggers: 'uk rental tax sweden', 'rental tax', 'hyresinkomst utomlands', 'non-resident landlord'."
version: 1.0.0
category: knowledge
tags: [tax, sweden, uk, rental]
---

# Sweden–UK Rental Tax

Helps a person who is tax resident in Sweden work out their obligations on rent from a UK property. General guidance only, not tax advice; always point to Skatteverket and HMRC for confirmation.

## When to Use

- User lives in Sweden and rents out property in the UK
- User asks whether UK rent is taxed in Sweden, the UK, or both
- NOT for: UK-resident landlords, capital gains on sale, corporate landlords

## Workflow

1. **Confirm residency** — Swedish tax residency depends on home and ties to Sweden. Non-residents are generally not taxed by Sweden on foreign rent.
2. **UK side** — UK taxes UK property profit regardless of residence. Report via HMRC Self Assessment (SA109 residence + SA105 UK property). Check the Non-Resident Landlord Scheme: agents/tenants (rent over £100/week) may withhold basic-rate tax unless the landlord is approved to receive rent gross (form NRL1).
3. **Swedish side** — Sweden taxes worldwide income. Private rental housing is capital income at 30% on net profit; report the taxable surplus in Section 7.3 (per Skatteverket's current "Hyra ut privatbostad" page), with SKV 2199 for the calculation. Skatteverket states the same rules apply to a home abroad as in Sweden. Actual costs are not deductible. Business-type letting goes on form NE at progressive rates.
4. **Double tax** — If UK tax is paid, claim a Swedish foreign tax credit (avräkning) under the UK–Sweden treaty, capped at Swedish tax on that income. If no UK tax is due (e.g. income within UK allowances), there is no credit and the full Swedish tax applies.
5. **Convert currency** — Convert GBP amounts to SEK for the Swedish return (see rates below) and keep records of rent, months owned and any UK tax paid.

## Calculator

`scripts/calc.mjs` applies Skatteverket's rules for a house or owner-flat (småhus/ägarlägenhet): a standard deduction of up to 40,000 SEK per year (pro-rated by months owned, split by ownership share, never above the rent) plus a deduction of 20% of the rent, then 30% capital tax. Actual costs are not deductible. Bostadsrätt and hyresrätt have different extra deductions that are not modelled. It assumes no UK tax is paid, so no foreign tax credit is applied. It reproduces Skatteverket's worked example (60,000 SEK rent gives an 8,000 SEK surplus and 2,400 SEK tax).

```
node skills/sweden-uk-rental-tax/scripts/calc.mjs --rent 12000 --year 2024 [--months 12] [--share 100] [--rate 13.5]
```

Amounts are in GBP; `--year` (2020–2040) picks the annual average rate below, `--rate` overrides it, `--share` is your ownership percentage. Years after 2026 have no published rate, so the 2026 average is used as an assumption; pass `--rate` for your own forecast.

A browser version of the same calculator is in `app/index.html` (open it directly; no build or server needed).

## GBP/SEK Annual Average Rates, 2020–2026

Source: Riksbank daily GBP/SEK (series SEKGBPPMI), averaged per year (SEK per 1 GBP). The browser app (`app/index.html`) reads these from `app/rates.js`, which `node skills/sweden-uk-rental-tax/scripts/update-rates.mjs` regenerates straight from the Riksbank API (browsers can't call it directly because it sends no CORS headers). The app has a read-only rate and fixes ownership at 100%. 2026 is the average of daily rates up to 23 Dec 2026 and is not yet the final published figure.

| Year | Annual average |
|---|---|
| 2020 | 11.7981 |
| 2021 | 11.8022 |
| 2022 | 12.4669 |
| 2023 | 13.1979 |
| 2024 | 13.5045 |
| 2025 | 12.9216 |
| 2026 (to 23 Dec) | 12.7936 |

## Examples

### Example 1: Basic Usage

**Input**: "I live in Sweden and rent out a flat in London. Do I pay tax in Sweden?"
**Output**: Yes if Swedish resident: declare in INK1 (credit for any UK tax paid); also file UK Self Assessment.

### Example 2: Edge Case

**Input**: "My letting agent deducts 20% tax. Is that enough?"
**Output**: That is NRLS withholding, an advance on UK tax. Still file Self Assessment, then claim the credit in Sweden.

## References

- [Skatteverket](https://www.skatteverket.se)
- [HMRC: Non-Resident Landlord Scheme](https://www.gov.uk/tax-uk-income-live-abroad/rent-and-property)
- [GBP/SEK 2020](https://valutakurs.nu/valutakurser/gbp/2020/)
