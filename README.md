# 司令塔 — 判断力を鍛える歴史シミュレーション

歴史上の危機で司令塔の椅子に座り、不完全な情報と制限時間の中で決断を下すブラウザゲーム。

Web 版: https://techgymjp.github.io/natsuko/ （`claude/sweet-bardeen-3tsevt` への push で `.github/workflows/pages.yml` が GitHub Pages に公開する。15言語対応）

## 収録作戦(各5局面)
| 作戦 | あなたの立場 | 1判断の持ち時間 |
|---|---|---|
| キューバ危機 (1962) | 米国大統領 | 90秒 |
| アポロ13号 (1970) | フライト・ディレクター | 75秒 |
| ミッドウェー海戦 (1942) | 第一航空艦隊司令長官 | 60秒 |
| エンデュアランス号 (1915) | 探検隊長 | 90秒 |
| チリ鉱山落盤事故 (2010) | 救出作戦の責任者 | 90秒 |
| ハドソン川の奇跡 (2009) | 機長 | 30秒 |

## 仕組み
- 入電に誤報が混じる。「裏を取る」で真偽を確かめられるが時間を使う
- AI参謀3人(慎重派・攻撃派・データ至上)のうち誰かが、もっともらしく間違える
- 決裁ごとに確信度と理由を入力。結果には運の要素がある
- 振り返り: 判断と結果のマトリクス、5つの軸のレーダー、判断の癖、局面ごとの誤報とAIの穴、もしも年表
- 今日の1判断(日替わり30問・連続記録)、判断プロフィール、対戦コードで友人と比較
- BGMと効果音はすべて Web Audio API でその場で合成(音声ファイルなし)

## iOS 版
Android と同じ Capacitor のプロジェクトに `ios/` を足している(Bundle ID `jp.techgym.natsuko`、iPhone 専用・縦画面)。Mac での作業手順は `docs/IOS_BUILD.md`。

- `npm run ios:sync`(テスト広告)/ `npm run ios:release`(本番広告。App Store 用)/ `npm run ios:open`
- アプリ用のビルドは `npm run build:app`。Web 版だけの部分(`<!-- web-only -->` / `// web-only:start` で囲んだ Google Play へのリンクなど)を取り除く。Web 版の公開は `npm run build`
- 広告ユニットは `js/ads.js` の `UNITS.android` と `UNITS.ios` に分かれている。iOS では同意確認のあとに App Tracking Transparency の確認を出す
- push のたびに GitHub Actions(`.github/workflows/ios.yml`)が、署名なしでシミュレーター向けにビルドできるかを確かめる
- App Store 用の画像は `docs/store/ios/`

## 言語
日本語と英語に対応。端末の言語が日本語なら日本語、それ以外は英語で始まり、タイトル画面と作戦室のボタンで切り替えられる(選択はブラウザに保存)。英語の文章は `js/en/` にあり、数値や判定は日本語版のデータ(`js/scenarios.js`、`js/daily.js`)を共通で使う。画面の文言は `js/i18n.js` にまとめている。

## 遊び方
`index.html` をブラウザで開くだけ。ビルド不要。記録はブラウザの localStorage に保存される。

## Android 版
Capacitor 8 で Android アプリにしている(パッケージ名 `jp.techgym.natsuko`、縦画面)。構成は techgymjp/jet-fighter の `docs/ANDROID_PORTING.md` と同じ。

- `npm run build` で `www/` に Web ファイルをコピーし、`js/ads-config.js`(テスト広告か本番広告か)と `js/build-info.js`(バージョン)を生成する
- ビルドは GitHub Actions(`.github/workflows/android.yml`)で行う。既定ブランチのビルドは Release `android-latest` に動作確認用の `shireito.apk` を載せる。署名鍵の Secrets があれば Google Play 用の署名付き AAB も作る
- 広告(AdMob): 画面下のバナー(作戦室・結末・振り返りなど。判断を下す画面では出さない)、作戦を終えて次へ進むときに2回に1回の全画面広告、1作戦に1回まで「広告を見て+30秒」のリワード広告
- AdMob のアプリ ID は `android/app/src/main/res/values/strings.xml` の `admob_app_id`、広告ユニット ID は `js/ads.js` の `production`。動作確認用 APK はテスト広告、Google Play 用の AAB だけが本番広告になる
- アプリでは戻るボタン、Android の共有メニューでのシェア、タイトル画面のビルド番号とプライバシーポリシー、広告の設定(同意が必要な地域のみ)に対応

## 構成
- `index.html` — 画面とスタイル
- `js/scenarios.js` — 6作戦のデータ
- `js/daily.js` — 今日の1判断のデータ
- `js/audio.js` — BGM・効果音の合成エンジン
- `js/game.js` — ゲーム進行と画面
- `js/i18n.js` — 画面の文言(日本語/英語)と言語の切り替え
- `js/en/` — シナリオと今日の1判断の英語版
- `js/ads.js` — AdMob 広告(Android アプリのときだけ動く)
- `android/` — Android プロジェクト(Capacitor)
- `scripts/build-web.js` — `www/` を作るビルドスクリプト

## ライセンス
著作権はテックジム株式会社に帰属します(All rights reserved)。許可なく複製・改変・再配布すること、Web サイトやアプリとして公開・販売すること、名前・アイコン・画像を使うことを禁止します。テックジムの受講生が学習目的で複製・改変することは許可しますが、アプリストアでの公開や広告掲載などの商用利用は禁止です。詳しくは `LICENSE` を参照してください。
