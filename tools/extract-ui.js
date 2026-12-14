// i18n.js の英語の UI 文言を取り出して、翻訳の元ファイル(tools/l10n-ui-en.js)を作る
// 使い方: node tools/extract-ui.js > tools/l10n-ui-en.js
const fs = require('fs'); const path = require('path'); const vm = require('vm');
const src = fs.readFileSync(path.join(__dirname, '..', 'js/i18n.js'), 'utf8').replace('return { get lang()', 'return { D, ADV_EN, ADV_NAME_EN, get lang()');
const ctx = { window: { SCENARIOS: [], DAILY: [], ADVISORS: {} }, document: { documentElement: {}, querySelectorAll: () => [] }, localStorage: { getItem: () => 'ja' }, navigator: { language: 'ja' } };
vm.runInNewContext(src, ctx);
const I = ctx.window.I18N; const out = {};
for (const [k, v] of Object.entries(I.D)) if (!/^(store\.|lang\.switch$)/.test(k)) out[k] = v[1];
for (const c of ['c', 'a', 'd']) { out[`adv.${c}.name`] = I.ADV_NAME_EN[c]; out[`adv.${c}.stance`] = I.ADV_EN[c].stance; out[`adv.${c}.desc`] = I.ADV_EN[c].desc; }
out['adv.line'] = '{stance}. {desc}.';
out['sep.title'] = '. ';
process.stdout.write('/* Command Seat UI text (English source). Keys stay the same; translate the values only. */\nwindow.I18N_UI = ' + JSON.stringify(out, null, 2) + ';\n');
