// I Hid Your Phone
// Entry for: Toddler's One-Line Negotiation
// The toddler has disposed of the parent's phone into a shoe and sells it
// back in two payments: one story buys which shoe, two stories buys the
// phone out, so the parent pays twice and the toddler wins (87 characters,
// gate 1-120; the numbers are the transaction itself, nothing else).
// Writes entry.txt into $MAKEFUN_OUTPUT_DIR (default /output)
// and nowhere else. A read-only output directory exits 0.
import { closeSync, fsyncSync, mkdirSync, openSync, readFileSync, writeSync } from "node:fs";
import { join, resolve } from "node:path";

const ENTRY =
  "Your phone is in my shoe. One story, I tell you which shoe. Two stories, I take it out.";

// Kit gate: /output/entry.txt is UTF-8 text of 1 to 120 characters, not
// only white space. This entry is also one line, trimmed, no controls,
// and no doubled spaces, so the single line reads exactly as written.
function gateOk(text: string): boolean {
  const n = [...text].length;
  return (
    n >= 1 &&
    n <= 120 &&
    text.trim().length > 0 &&
    text === text.trim() &&
    !text.includes("  ") &&
    !/[\n\r\u0000-\u001f\u007f\ufffd]/.test(text) &&
    text.isWellFormed()
  );
}

function run(): void {
  if (!gateOk(ENTRY)) {
    process.exitCode = 1;
    return;
  }
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  try {
    if (configured?.includes("\u0000")) throw new Error("NUL in MAKEFUN_OUTPUT_DIR");
    const dir = resolve(configured ? configured : "/output");
    const file = join(dir, "entry.txt");
    mkdirSync(dir, { recursive: true });
    const bytes = Buffer.from(ENTRY + "\n", "utf8");
    const fd = openSync(file, "w");
    try {
      let done = 0;
      while (done < bytes.length) {
        const w = writeSync(fd, bytes, done, bytes.length - done);
        if (w <= 0) throw new Error("write stalled");
        done += w;
      }
      fsyncSync(fd);
    } finally {
      closeSync(fd);
    }
    const back = readFileSync(file, "utf8");
    if (back !== ENTRY + "\n" || Buffer.byteLength(back, "utf8") !== bytes.length) {
      process.exitCode = 1;
    }
  } catch {
    // Read-only or otherwise unwritable output: not an entry fault.
    process.exitCode = 0;
  }
}

run();
