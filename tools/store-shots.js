// Google Play 用の画像を言語ごとに作る(スクリーンショット 8 枚 + フィーチャー グラフィック)
// 使い方: npm run build:app && node tools/store-shots.js [locale ...]
// 出力: fastlane/metadata/android/<locale>/images/phoneScreenshots/1.png … 8.png, featureGraphic.png
//       docs/store/play/<locale>/screenshots/1-title.png …, feature-graphic.png（play-publisher 用）
const path = require('path');
const fs = require('fs');
let playwright;
try { playwright = require('playwright'); } catch (e) { playwright = require('/opt/node22/lib/node_modules/playwright'); }
const { chromium } = playwright;

const root = path.join(__dirname, '..');
const site = path.join(root, 'www');
const CAP = require('./store-captions.json');
const ALL = Object.keys(CAP).filter(k => !k.startsWith('_'));
const locales = process.argv.slice(2).length ? process.argv.slice(2) : ALL;

const W = 1080, H = 1920, BAND = 300;
const VW = 412, DPR = W / VW, VH = Math.round((H - BAND) / DPR);
// 「今日の1判断」を dday(DAILY の 0 番目)にするための日付
const FIXED = new Date('2027-01-02T10:00:00Z').getTime();
const IDS = ['chile', 'tylenol', 'amundsen', 'london', 'apollo', 'shackleton', 'okehazama', 'kurofune', 'edo', 'armada', 'delaware', 'berlin', 'qf32', 'thaicave', 'cuba', 'midway', 'tmi', 'britain', 'gemini8', 'hudson'];

const FONT = {
  ja: "'Noto Sans CJK JP'", ko: "'Noto Sans CJK KR'", 'zh-TW': "'Noto Sans CJK TC'",
  th: "'Noto Sans Thai'", ar: "'Noto Sans Arabic'"
};
const fontOf = l => `${FONT[l] || "'Noto Sans'"}, 'Noto Sans', sans-serif`;
const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

async function gamePage(browser, lang) {
  const ctx = await browser.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: DPR, isMobile: true, hasTouch: true, locale: lang });
  await ctx.addInitScript(([l, now, ids]) => {
    const Real = Date;
    class D extends Real { constructor(...a) { super(...(a.length ? a : [now])); } static now() { return now; } }
    window.Date = D;
    try {
      localStorage.setItem('shireito.lang', l);
      localStorage.setItem('shireito.v1', JSON.stringify({ runs: [], daily: { last: null, streak: 0, results: {} }, name: '', audio: false, unlocked: ids }));
    } catch (e) { /* なし */ }
  }, [lang, FIXED, IDS]);
  const p = await ctx.newPage();
  p.on('pageerror', e => console.error(lang, 'pageerror', e.message));
  await p.goto('file://' + site + '/index.html');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(800);
  return p;
}
const scrollTo = (p, sel, off = 70) => p.evaluate(([s, o]) => {
  const el = document.querySelector(s); if (!el) return;
  window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - o);
}, [sel, off]);

async function startCuba(p) {
  await p.click('#enter'); await p.waitForTimeout(400);
  await p.locator('.sc-card').nth(IDS.indexOf('cuba')).click(); await p.waitForTimeout(400);
  await p.locator('#brief .btn.ghost').click(); await p.locator('#brief .btn').first().click();
  await p.waitForSelector('#inv:not([disabled])', { timeout: 30000 }); await p.waitForTimeout(600);
}

async function shots(browser, lang) {
  const out = [];
  const snap = async p => { await p.waitForTimeout(500); out.push(await p.screenshot()); };
  // 1 タイトル
  let p = await gamePage(browser, lang);
  await snap(p);
  // 2 入電(裏を取ると誤報に判が押される)・3 参謀・4 決裁・5 振り返り・6 もしも年表
  await startCuba(p);
  await p.click('#inv'); await p.waitForTimeout(1600);
  await scrollTo(p, '.report', 120); await snap(p);
  await scrollTo(p, '.adv-top', 110); await snap(p);
  await p.locator('#turn .opt').nth(1).click(); await p.click('#go');
  await p.waitForSelector('.overlay .btn'); await p.waitForTimeout(1800);
  await p.evaluate(() => document.querySelectorAll('.overlay, .overlay *').forEach(e => { e.scrollTop = 0; }));
  await snap(p);
  await p.click('.overlay .btn');
  for (let t = 1; t < 5; t++) {
    await p.waitForSelector('#inv:not([disabled])', { timeout: 30000 });
    await p.locator('#turn .opt').nth(t === 2 ? 0 : 1).click(); await p.click('#go');
    await p.waitForSelector('.overlay .btn'); await p.click('.overlay .btn');
  }
  await p.waitForSelector('#ending .row .btn'); await p.waitForTimeout(800);
  await p.evaluate(() => [...document.querySelectorAll('#ending button')].find(b => b.textContent === window.I18N.t('end.review')).click()); await p.waitForTimeout(1200);
  await scrollTo(p, '.quad', 150); await snap(p);
  await p.click('#tab-tl'); await p.waitForTimeout(600);
  await scrollTo(p, '#review .tabs', 70); await snap(p);
  await p.context().close();
  // 7 作戦の一覧
  p = await gamePage(browser, lang);
  await p.click('#enter'); await p.waitForTimeout(600);
  await scrollTo(p, '.cards', 70); await snap(p);
  // 8 今日の1判断
  await p.click('.daily-card .btn'); await p.waitForSelector('#daily .opt'); await p.waitForTimeout(400);
  await p.locator('#daily .opt').first().click(); await p.click('#dgo'); await p.waitForTimeout(1500);
  await p.evaluate(() => window.scrollTo(0, 0)); await snap(p);
  await p.context().close();
  return out;
}

async function compose(browser, info, img, cap) {
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const dir = info.lang === 'ar' ? 'rtl' : 'ltr';
  await p.setContent(`<!doctype html><html lang="${info.lang}" dir="${dir}"><meta charset="utf-8"><style>
    html,body{margin:0;width:${W}px;height:${H}px;background:#0b0f14;overflow:hidden}
    .band{height:${BAND}px;box-sizing:border-box;padding:0 72px;display:flex;align-items:center;justify-content:center;text-align:center;
      background:linear-gradient(180deg,#1b2430,#11161d);border-bottom:4px solid #f0a830;color:#f3ecdc;
      font-family:${fontOf(info.lang)};font-weight:700;font-size:${cap.length > 44 ? 54 : 62}px;line-height:1.35}
    img{display:block;width:${W}px;height:${H - BAND}px}
  </style><div class="band"><span>${esc(cap)}</span></div><img src="data:image/png;base64,${img.toString('base64')}">`);
  await p.evaluate(() => document.fonts.ready);
  const buf = await p.screenshot();
  await ctx.close();
  return buf;
}

async function feature(browser, info, card) {
  const ctx = await browser.newContext({ viewport: { width: 1024, height: 500 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const dir = info.lang === 'ar' ? 'rtl' : 'ltr';
  const len = info.title.length;
  const size = /^(ja|ko|zh-TW)$/.test(info.lang) ? (len > 16 ? 44 : 62) : (len > 24 ? 50 : 60);
  await p.setContent(`<!doctype html><html lang="${info.lang}" dir="${dir}"><meta charset="utf-8"><style>
    html,body{margin:0;width:1024px;height:500px;overflow:hidden;background:#11161d;
      background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:32px 32px}
    .wrap{position:absolute;inset:0;display:grid;grid-template-columns:1.05fr .95fr;align-items:center;padding:0 56px;gap:36px;font-family:${fontOf(info.lang)}}
    .brand{color:#9aa4b2;font:600 20px 'Noto Sans',sans-serif;letter-spacing:.18em;margin-bottom:14px}
    h1{margin:0;color:#f3ecdc;font-size:${size}px;line-height:1.2;font-weight:800}
    h1 i{color:#f0a830;font-style:normal}
    p{margin:18px 0 0;color:#c9d1dc;font-size:24px;line-height:1.45}
    .card{background:#eee6d3;color:#2b261d;border:4px solid #c0392b;border-radius:6px;padding:22px 24px 64px;transform:rotate(${dir === 'rtl' ? 3 : -3}deg);position:relative;box-shadow:0 18px 40px rgba(0,0,0,.45)}
    .from{font:600 15px 'IBM Plex Mono','Noto Sans Mono',monospace;color:#6f6552;text-transform:uppercase;margin-bottom:10px;font-family:${fontOf(info.lang)}}
    .body{font-size:22px;line-height:1.5}
    .stamp{position:absolute;inset-inline-end:20px;bottom:16px;color:#c0392b;border:3px double #c0392b;padding:2px 14px;font-weight:800;font-size:22px;transform:rotate(-6deg)}
  </style><div class="wrap"><div><div class="brand">COMMAND SEAT</div><h1>${esc(info.title)}<i>.</i></h1><p>${esc(info.caps[0])}</p></div>
  <div class="card"><div class="from">${esc(card.from)}</div><div class="body">${esc(card.body)}</div><div class="stamp">${esc(card.stamp)}</div></div></div>`);
  await p.evaluate(() => document.fonts.ready);
  const buf = await p.screenshot();
  await ctx.close();
  return buf;
}

// フィーチャー グラフィックのカードの文言(ゲームの中の文言を使う)
async function cardText(browser, lang) {
  const p = await gamePage(browser, lang);
  const r = await p.evaluate(() => {
    const sc = window.SCENARIOS.find(s => s.id === 'cuba');
    const rep = sc.turns[0].rep[1];
    return { from: rep.f, body: rep.t, stamp: window.I18N.t('turn.flag') };
  });
  await p.context().close();
  return r;
}

const SCENES = ['title', 'reports', 'advisors', 'verdict', 'review', 'timeline', 'missions', 'daily'];

(async () => {
  if (!fs.existsSync(path.join(site, 'index.html'))) { console.error('run npm run build:app first'); process.exit(1); }
  const browser = await chromium.launch();
  for (const loc of locales) {
    const info = CAP[loc];
    const dir = path.join(root, 'fastlane/metadata/android', loc, 'images');
    const ss = path.join(dir, 'phoneScreenshots');
    fs.mkdirSync(ss, { recursive: true });
    const imgs = await shots(browser, info.lang);
    // play-publisher（Upload store listing）が読む場所にも同じ画像を置く
    const play = path.join(root, 'docs/store/play', loc);
    const pss = path.join(play, 'screenshots');
    fs.rmSync(pss, { recursive: true, force: true });
    fs.mkdirSync(pss, { recursive: true });
    for (let i = 0; i < imgs.length; i++) {
      const png = await compose(browser, info, imgs[i], info.caps[i]);
      fs.writeFileSync(path.join(ss, `${i + 1}.png`), png);
      fs.writeFileSync(path.join(pss, `${i + 1}-${SCENES[i]}.png`), png);
    }
    const card = await cardText(browser, info.lang);
    const fg = await feature(browser, info, card);
    fs.writeFileSync(path.join(dir, 'featureGraphic.png'), fg);
    fs.writeFileSync(path.join(play, 'feature-graphic.png'), fg);
    console.log(loc, imgs.length, 'screenshots + featureGraphic');
  }
  await browser.close();
})();
