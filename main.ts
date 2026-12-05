// ETH Tomorrow: Sharpest Price Call Wins $3 — make.fun entry.
//
// Writes one short ETH price call for tomorrow (Sun 6 Dec 2026) to
// /output/entry.txt. Node 22, stdlib only, no network, deterministic:
// the same bytes come out on every run.
//
// Price anchor: ETH $1,285.44 (CoinGecko, fetched 2026-12-05 23:32 WIB).
// The call targets $1,450 — a bounce off the $1,200 round number after a
// -17.6% liquidation cascade — with $1,200 as the checkable invalidation.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "ETH closes tomorrow near $1,450: today's -17.6% crash to $1,285 was a " +
  "liquidation cascade, not spot conviction — leveraged longs were flushed " +
  "and funding reset, so forced selling drove the move. With leverage " +
  "cleared, spot buyers defend the $1,200 round number and shorts cover " +
  "into the bounce. Wrong if ETH closes below $1,200 — that breaks the " +
  "level and opens $1,000.";

function sentenceCount(text) {
  // Count only sentence-ending punctuation: a period (or ! / ?) that is
  // followed by a space plus a capital letter, or by the end of the text.
  // This keeps decimal points inside figures like -17.6% from counting.
  const endings = text.match(/[.!?]+(?=\s+[A-Z]|$)/g);
  return endings === null ? 0 : endings.length;
}

function main() {
  const outDir = process.env.OUTPUT_DIR || "/output";
  const text = CALL;

  // Gate guards: 1-600 UTF-8 characters, not only whitespace,
  // exactly three sentences.
  const chars = [...text].length;
  if (chars < 1 || chars > 600) {
    throw new Error(`entry must be 1-600 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const sentences = sentenceCount(text);
  if (sentences !== 3) {
    throw new Error(`entry must be 3 sentences, got ${sentences}`);
  }

  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");

  // Verify what was written by reading it back: the file must hold
  // exactly the guarded call, byte for byte.
  const written = readFileSync(outPath, "utf8");
  if (written !== text) {
    throw new Error("written entry.txt does not match the guarded call");
  }
}

main();
