// Bitcoin Prediction Price Tomorrow — make.fun entry
// u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe
//
// Forecast for the Bitcoin closing price in USD at the close of
// Sunday, 6 December 2026 (the day after entries close).
//
// Grounded in the market as of Thursday, 3 December 2026 (WIB):
// BTC opened near $58,935, crashed about 12% intraday to $50,855 —
// its lowest since August 2024 — breaking the $60,000 support on
// record spot-ETF outflows and the NSA cryptography scare, before
// recovering toward the low-$50,000s. The low held above $50,000.
//
// The sandbox has no network, so the forecast is baked in as a
// constant; this program simply writes it to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "Bitcoin closes Sunday, Dec 6 at $54,000. Thursday's 12% crash to " +
  "$50,855 broke $60,000 support on record ETF outflows, but the low " +
  "held above $50,000 and one-day washouts exhaust sellers; weekend " +
  "flows should settle price in the mid-$50s. A close below $50,000 " +
  "voids this call.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, FORECAST, "utf8");
console.log(`Wrote ${FORECAST.length} chars to ${outFile}`);
