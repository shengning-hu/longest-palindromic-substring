// Longest palindromic substring length per input line (Manacher, O(n) per line).
import { readFileSync } from "node:fs";

const input = readFileSync(0, "utf8");
if (input.length === 0) process.exit(0);
const lines = input.split("\n");
if (lines[lines.length - 1] === "") lines.pop();

const out = new Array(lines.length);
for (let li = 0; li < lines.length; li++) {
  let s = lines[li];
  if (s.charCodeAt(s.length - 1) === 13) s = s.slice(0, -1);
  const n = s.length;
  if (n < 2) { out[li] = n; continue; }
  // d1[i] = radius count of odd palindromes centred at i; d2[i] = even, centre between i-1,i.
  const d1 = new Int32Array(n);
  const d2 = new Int32Array(n);
  let best = 1, l = 0, r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s.charCodeAt(i - k) === s.charCodeAt(i + k)) k++;
    d1[i] = k--;
    if (i + k > r) { l = i - k; r = i + k; }
    const len = 2 * d1[i] - 1;
    if (len > best) { best = len; if (best === n) break; }
  }
  if (best < n) {
    l = 0; r = -1;
    for (let i = 0; i < n; i++) {
      let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
      while (i - k - 1 >= 0 && i + k < n && s.charCodeAt(i - k - 1) === s.charCodeAt(i + k)) k++;
      d2[i] = k--;
      if (i + k > r) { l = i - k - 1; r = i + k; }
      const len = 2 * d2[i];
      if (len > best) { best = len; if (best === n) break; }
    }
  }
  out[li] = best;
}
process.stdout.write(out.join("\n") + "\n");
