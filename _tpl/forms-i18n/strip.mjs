import fs from 'fs';
for (const f of process.argv.slice(2)) {
  let s = fs.readFileSync(f, 'utf8');
  const M = '<!-- STRIP-BEFORE-LAUNCH -->';
  let n = 0, i;
  while ((i = s.indexOf(M)) !== -1) {
    let j = i + M.length;
    const rest = s.slice(j);
    const m = rest.match(/^\s*<(div|button|input|script)\b[\s\S]*?(<\/\1>|\/>(?=\s)|>(?=\s*<))/);
    if (!m) { console.error('no element after marker in', f, 'at', i, rest.slice(0,80)); process.exit(1); }
    let end = j + m[0].length;
    if (m[1]==='input') { const k = rest.indexOf('>'); end = j + k + 1; }
    if (m[1]==='div') { // draft div may contain nested tags but no nested div
      const k = rest.indexOf('</div>'); end = j + k + 6; }
    s = s.slice(0, i).replace(/[ \t]*$/, '') + s.slice(end).replace(/^[ \t]*\n?/, '\n').replace(/^\n(?=\s*\n)/,'');
    n++;
  }
  s = s.replace(/<body\s+data-fb-key[^>]*>/, '<body>');
  fs.writeFileSync(f, s);
  console.log(f, 'stripped', n, 'remaining fb refs:', (s.match(/fav-btn|fav-note|feedback\.js|STRIP-BEFORE|class="draft"|data-fb-/g)||[]).length);
}
