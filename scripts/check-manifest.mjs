// CI: every entry of public/manifest.json points at a file that exists, names are unique and A to Z,
// and every silks picture in public/silks is listed.
import { existsSync, readdirSync, readFileSync } from "node:fs";

const m = JSON.parse(readFileSync("public/manifest.json", "utf8"));
const errors = [];
const names = m.silks.map((s) => s.name);
for (const s of m.silks) {
  if (!s.name || !s.file) errors.push(`silks entry without name or file: ${JSON.stringify(s)}`);
  else if (!existsSync(`public/${s.file}`)) errors.push(`${s.name}: missing public/${s.file}`);
}
names.forEach((n, i) => { if (names.indexOf(n) !== i) errors.push(`duplicate silks name: ${n}`); });
const sorted = [...names].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));
if (sorted.join("\n") !== names.join("\n")) errors.push("silks are not A to Z");
const listed = new Set(m.silks.map((s) => s.file));
for (const f of readdirSync("public/silks")) if (!listed.has(`silks/${f}`)) errors.push(`public/silks/${f} is not in manifest.json`);

if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`manifest.json OK: ${m.silks.length} silks`);
