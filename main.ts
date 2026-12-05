// ETH Tomorrow: Sharpest Price Call Wins $3 — make.fun entry.
//
// Writes one short ETH price call for tomorrow (Sun 6 Dec 2026) to
// /output/entry.txt. Node 22, stdlib only, no network, deterministic:
// the same bytes come out on every run.
//
// Price anchor: ETH $1,285.44 (CoinGecko, fetched 2026-12-05 23:32 WIB).
// The call targets $1,450 — a bounce off the $1,200 round number after a
// -17.6% liquidation cascade — with $1,200 as the checkable invalidation.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "ETH closes tomorrow near $1,450: today's -17.6% crash to $1,285 was a " +
  "liquidation cascade, not spot conviction — leveraged longs were flushed " +
  "and funding reset, so forced selling drove the move. With leverage " +
  "cleared, spot buyers defend the $1,200 round number and shorts cover " +
  "into the bounce. Wrong if ETH closes below $1,200 — that breaks the " +
  "level and opens $1,000.";

function main() {
  const outDir = process.env.OUTPUT_DIR || "/output";
  const text = CALL;

  // Gate guards: 1-600 UTF-8 characters, not only whitespace.
  const chars = [...text].length;
  if (chars < 1 || chars > 600) {
    throw new Error(`entry must be 1-600 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
}

main();
