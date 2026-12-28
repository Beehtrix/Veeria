/** True for a regex that only searches one line. */

/** Escapes `$` so String.replace writes the replacement text exactly as typed. */
export function literalReplacement(repl: string): string {
  return repl.replace(/\$/g, '$$$$');
}

/** The replacement String.replace needs for the current search mode: literal text when regex is off, group codes when it is on. */
export function replacementFor(repl: string, regex: boolean): string {
  return regex ? repl : literalReplacement(repl);
}

/** Replaces the one match that starts at `at`, with the rest of the string around it as context
 *  ($1, lookarounds, ^ and \b work as in a full replace). `out` is what the match became. */
export function replaceAt(s: string, re: RegExp, at: number, repl: string): { text: string; out: string } | null {
  const y = new RegExp(re.source, re.flags.replace(/[gy]/g, '') + 'y');
  y.lastIndex = at;
  const m = y.exec(s);
  if (!m) return null;
  y.lastIndex = at;
  const text = s.replace(y, repl);
  const tail = s.length - (at + m[0].length);
  return { text, out: text.slice(at, text.length - tail) };
}
