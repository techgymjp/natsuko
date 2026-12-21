// 翻訳ファイル(js/l10n/<lang>/*.js)が英語版と同じ形かを調べる
// 使い方: node tools/check-l10n.js <lang> [file.js ...]
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const lang = process.argv[2];
if (!lang) { console.error('usage: node tools/check-l10n.js <lang> [files]'); process.exit(2); }
const dir = path.join(root, 'js', 'l10n', lang);
const load = (file, win = {}) => { vm.runInNewContext(fs.readFileSync(file, 'utf8'), { window: win }, { filename: file }); return win; };

function enUI() { const w = {}; vm.runInNewContext(fs.readFileSync(path.join(root, 'tools/l10n-ui-en.js'), 'utf8'), { window: w }); return w.I18N_UI; }

let errors = 0, strings = 0, same = 0;
const err = (f, p, m) => { errors++; if (errors < 60) console.log(`  ✗ ${f} ${p}: ${m}`); };
const ph = s => (s.match(/\{\w+\}/g) || []).sort().join(',');
function cmp(f, p, en, tr) {
  if (typeof en === 'string') {
    if (typeof tr !== 'string') return err(f, p, 'missing or not a string');
    strings++;
    if (!tr.trim() && en.trim()) err(f, p, 'empty');
    if (ph(en) !== ph(tr)) err(f, p, `placeholders differ: [${ph(en)}] vs [${ph(tr)}]`);
    if (tr === en && /[a-z]{4,}\s+[a-z]{3,}/.test(en)) same++;
    if (/[぀-ヿ]/.test(tr) && lang !== 'ja') err(f, p, 'contains Japanese kana');
    return;
  }
  if (Array.isArray(en)) {
    if (!Array.isArray(tr)) return err(f, p, 'not an array');
    if (tr.length !== en.length) err(f, p, `array length ${tr.length} != ${en.length}`);
    en.forEach((x, i) => cmp(f, `${p}[${i}]`, x, tr[i]));
    return;
  }
  if (en && typeof en === 'object') {
    if (!tr || typeof tr !== 'object') return err(f, p, 'not an object');
    for (const k of Object.keys(en)) cmp(f, `${p}.${k}`, en[k], tr[k]);
    for (const k of Object.keys(tr)) if (!(k in en)) err(f, p, `extra key ${k}`);
  }
}

const enDir = path.join(root, 'js', 'en');
const files = process.argv.slice(3).length ? process.argv.slice(3) : fs.readdirSync(dir).filter(f => f.endsWith('.js'));
for (const f of files) {
  const file = path.join(dir, path.basename(f));
  if (!fs.existsSync(file)) { err(f, '', 'file not found'); continue; }
  let tr;
  try { tr = load(file); } catch (e) { err(f, '', 'syntax/runtime error: ' + e.message); continue; }
  if (f === 'ui.js') { cmp(f, 'I18N_UI', enUI(), tr.I18N_UI); continue; }
  const en = load(path.join(enDir, f), { DAILY_EN: {}, SCENARIOS_EN: {} });
  if (/^daily/.test(f)) cmp(f, 'DAILY_L10N', en.DAILY_EN, tr.DAILY_L10N);
  else cmp(f, 'SCENARIOS_L10N', en.SCENARIOS_EN, tr.SCENARIOS_L10N);
}
console.log(`${lang}: ${files.length} files, ${strings} strings, ${errors} errors, ${same} long strings left identical to English`);
process.exit(errors ? 1 : 0);
