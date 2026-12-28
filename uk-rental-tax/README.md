# Swedish tax on UK rental income

Static browser calculator (open `index.html`, no install). Applies Skatteverket's rules for letting a private house or owner-flat: standard deduction up to 40,000 SEK (pro-rated by months owned) plus 20% of rent, then 30% capital tax. The taxable surplus is entered in Section 7.3 of the Swedish tax return. Assumes 100% ownership and no UK tax. General information, not tax advice.

- Monthly GBP rent for each month, converted to SEK with the Riksbank annual average GBP/SEK rate (read-only).
- Inputs are saved per year in your browser's localStorage only; nothing is sent anywhere.
- Refresh the rates with `node update-rates.mjs` (pulls Riksbank series SEKGBPPMI into `rates.js`).
