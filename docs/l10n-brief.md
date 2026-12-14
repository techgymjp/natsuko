# Translation brief: Command Seat (司令塔) game text

The game is a history decision-training game. The player sits in the commander's seat in real historical crises
(Cuban Missile Crisis, Apollo 13, Thai cave rescue…), reads reports, hears three AI advisors, and picks an option
under a timer. Text must read like a polished, natural game written in the target language: short, clear,
tense, factual. Translate from the **English** source files. Accuracy of historical facts, names, dates and
numbers matters more than style; never add or drop facts.

## Files

| Source (English) | Write to | Header of the translated file |
|---|---|---|
| `tools/l10n-ui-en.js` | `js/l10n/<lang>/ui.js` | `window.I18N_UI = { … };` (same as source) |
| `js/en/daily.js`, `js/en/daily-a.js`, `js/en/daily-b.js` | `js/l10n/<lang>/daily.js`, `daily-a.js`, `daily-b.js` (same file names) | `window.DAILY_L10N = Object.assign(window.DAILY_L10N \|\| {}, { … });` |
| `js/en/<mission>.js` | `js/l10n/<lang>/<mission>.js` (same file name) | first two lines become `window.SCENARIOS_L10N = window.SCENARIOS_L10N \|\| {};` and `window.SCENARIOS_L10N.<mission> = { … };` |

Keep the exact same object structure: same keys, same order, same array lengths, one translated string for every
English string. Translate string **values** only, never keys. Keep the quoting style of the source (backtick
template strings in missions, single-quoted strings in daily files, double-quoted JSON in ui). Inside a backtick
string never use a backtick or `${`; inside a single-quoted string escape `'` as `\'`; inside a double-quoted string
escape `"` as `\"`. Use typographic quotes of your language inside the text where natural (« », „ “, 「」, “ ”…).

Check every file you write with `node tools/check-l10n.js <lang> <file.js>` (it must print `0 errors`). Fix and
re-run until it passes. Do not modify any other file, do not run git.

## Rules

- `{name}`, `{n}`, `{title}` etc. are placeholders: keep each one exactly (you may move it within the sentence).
- Brand name: keep **Command Seat** in Latin letters, untranslated (`title.h1`, `brand.sub`, share texts).
- Advisors are proper names; use exactly these forms everywhere (ui `adv.*.name` and every mention in missions):

  | lang | c | a | d |
  |---|---|---|---|
  | es-419, pt-BR, de, fr, it, id, vi, tr | Minerva | Ares | Laplace |
  | ru | Минерва | Арес | Лаплас |
  | ko | 미네르바 | 아레스 | 라플라스 |
  | zh-TW | 密涅瓦 | 阿瑞斯 | 拉普拉斯 |
  | th | มิเนอร์วา | แอรีส | ลาปลาซ |
  | ar | مينيرفا | آريس | لابلاس |

- Numbers: Western digits 0-9 everywhere (also in Arabic and Thai). Gregorian years (no Buddhist era).
- Every `year:` value must still contain the 4-digit year, e.g. `octobre 1962`.
- `clock:` values: day/date part, then an ASCII comma and space `, `, then the time, e.g. `16 octobre, 8 h 45`.
  The day/date part must not contain a comma (the game shows the text before the first comma as the date).
  If the English clock has no comma, yours must not have one either.
- `adv.line` is how one advisor is introduced (`{stance}. {desc}.`); adapt punctuation to your language
  (e.g. zh-TW `{stance}。{desc}。`). `sep.title` joins a bold title to its text (`. ` in English; zh-TW `。`).
- Keep `f:` (report sender) short: it is shown in small caps above a report.
- Option labels `l:` are buttons: keep them short and imperative.
- Units: keep metric/imperial as in the source.
- Proper names, places, ships, units: use the standard established form in your language
  (e.g. Wikipedia in that language). Japanese names in standard romanization or your language's usual form.
- No mention of AI models, prices, rankings. Do not add notes or comments in the file.
- Address the player consistently:

  | lang | address |
  |---|---|
  | es-419 | tú (Latin American Spanish, no vosotros) |
  | pt-BR | você (Brazilian Portuguese) |
  | de | du |
  | fr | vous |
  | it | tu |
  | ru | вы |
  | tr | sen |
  | ko | polite 합니다/해요 style; UI buttons in short noun/verb form |
  | zh-TW | 你 (Traditional Chinese, Taiwan usage and terms) |
  | id | Anda |
  | vi | bạn |
  | th | คุณ (neutral, avoid gendered particles where possible; ครับ/ค่ะ not needed) |
  | ar | Modern Standard Arabic, أنت; prefer wording that works for any gender |
