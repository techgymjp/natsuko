/* 司令塔 — 表示言語を決めて、日本語・英語以外の翻訳ファイルを読み込む
 * 言語は保存した選択、なければ端末の言語で決める(対応していない言語は英語)。
 * 英語のファイル(js/en/*.js)の後、i18n.js の前に読み込む。翻訳が欠けている部分は英語で表示する。
 */
(() => {
  'use strict';
  const LANGS = [
    ['ja', '日本語', 'ja'], ['en', 'English', 'en'], ['es', 'Español', 'es-419'], ['pt', 'Português (Brasil)', 'pt-BR'],
    ['de', 'Deutsch', 'de'], ['fr', 'Français', 'fr'], ['it', 'Italiano', 'it'], ['ko', '한국어', 'ko'],
    ['zh-TW', '繁體中文', 'zh-TW'], ['id', 'Bahasa Indonesia', 'id'], ['ru', 'Русский', 'ru'], ['vi', 'Tiếng Việt', 'vi'],
    ['tr', 'Türkçe', 'tr'], ['th', 'ไทย', 'th'], ['ar', 'العربية', 'ar']
  ];
  const codes = LANGS.map(l => l[0]);
  function fromDevice() {
    const list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']);
    for (const raw of list) {
      const n = String(raw).toLowerCase();
      if (/^zh/.test(n)) return 'zh-TW';
      if (/^(id|in)\b/.test(n)) return 'id';
      const base = n.split(/[-_]/)[0];
      if (codes.includes(base)) return base;
    }
    return 'en';
  }
  let lang = null;
  try { lang = localStorage.getItem('shireito.lang'); } catch (e) { /* 保存なし */ }
  if (!codes.includes(lang)) lang = fromDevice();
  const info = LANGS.find(l => l[0] === lang);
  const html = document.documentElement;
  html.lang = info[2];
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  html.dataset.lang = lang;
  window.I18N_LANG = lang;
  window.I18N_LANGS = LANGS.map(l => ({ code: l[0], name: l[1] }));

  // 文字に合った書体(Web フォントが読めなくても端末の書体で表示できるよう、CSS 側に代わりの書体も書いてある)
  const FONTS = {
    ko: 'Noto+Sans+KR:wght@400;500;700&family=Noto+Serif+KR:wght@600;800',
    'zh-TW': 'Noto+Sans+TC:wght@400;500;700&family=Noto+Serif+TC:wght@600;800',
    th: 'Noto+Sans+Thai:wght@400;500;700&family=Noto+Serif+Thai:wght@600;800',
    ar: 'Noto+Sans+Arabic:wght@400;500;700&family=Noto+Naskh+Arabic:wght@600;700',
    ru: 'Noto+Sans:wght@400;500;700&family=Noto+Serif:wght@600;800',
    vi: 'Noto+Sans:wght@400;500;700&family=Noto+Serif:wght@600;800'
  };
  if (FONTS[lang]) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${FONTS[lang]}&display=swap`;
    document.head.appendChild(link);
  }

  if (lang === 'ja' || lang === 'en') return;
  const FILES = ['ui', 'daily', 'daily-a', 'daily-b',
    'cuba', 'apollo', 'midway', 'shackleton', 'chile', 'hudson', 'okehazama', 'kurofune', 'edo', 'armada',
    'delaware', 'london', 'britain', 'berlin', 'gemini8', 'tmi', 'tylenol', 'amundsen', 'qf32', 'thaicave'];
  // 同期で順に読み込む(i18n.js より前に揃っている必要がある)
  document.write(FILES.map(f => `<script src="js/l10n/${lang}/${f}.js"><\/script>`).join(''));
})();
