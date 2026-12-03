import fs from 'fs';
const [,, name, src] = process.argv;
const table = (await import(`./${name}.mjs`)).default;
const en = fs.readFileSync(src, 'utf8');
for (const [i, lang] of [[1,'es'],[2,'ru']]) {
  let out = en, miss = 0;
  for (const row of table) {
    if (!out.includes(row[0])) { console.error(`[${lang}] MISS: ${row[0].slice(0,70)}`); miss++; continue; }
    out = out.split(row[0]).join(row[i]);
  }
  out = out.replace(/<html lang="en"/, `<html lang="${lang}"`);
  fs.writeFileSync(src.replace('.html', `-${lang}.html`), out);
  console.log(lang, 'misses', miss);
}
