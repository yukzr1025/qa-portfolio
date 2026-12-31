# qa-portfolio

テスト計画・テスト設計からPlaywrightによるE2E自動化まで、QAの一連の成果物をまとめたポートフォリオ

## 題材

[HOTEL PLANISPHERE](https://hotel-example-site.takeyaqa.dev/ja/)（テスト自動化の練習用に公開されているWebサイト）

## ディレクトリ構成

> 「作成予定」と書いたものは、まだリポジトリにありません。

```
qa-portfolio/
├── README.md                    # このファイル。ポートフォリオの概要と構成
├── docs/                        # 仕様・テスト設計のドキュメント
│   ├── templates/               # ドキュメントのテンプレート
│   │   ├── screen-spec.md       # 画面仕様書のテンプレート
│   │   └── suspected-issues.md  # 不具合疑惑リストのテンプレート
│   ├── screens/                 # 画面仕様書（画面ごとに1ファイル）
│   │   ├── SCR-01-login.md      # ログイン
│   │   ├── SCR-02-mypage.md     # マイページ
│   │   └── images/              # 画面仕様書に貼るスクリーンショット（画面ごとのフォルダ）
│   ├── suspected-issues.md      # 不具合疑惑リスト
│   ├── test-plan.md             # テスト計画書（範囲・方針・環境・スケジュール）（作成予定）
│   └── test-viewpoints.md       # テスト観点表（画面・機能ごとの観点）（作成予定）
├── screenshots/                 # 画面仕様書のスクリーンショットを撮るスクリプト（Playwright）
│   ├── helpers.ts               # 保存先・画面サイズなどの共通処理
│   ├── SCR-01-login.spec.ts     # ログイン画面
│   └── SCR-02-mypage.spec.ts    # マイページ
├── tests/                       # Playwright のE2Eテスト
│   ├── login.spec.ts            # ログイン：成功・失敗（作成予定）
│   └── reserve.spec.ts          # 宿泊予約（作成予定）
├── .github/
│   └── workflows/
│       └── playwright.yml       # push 時に GitHub Actions でテストを実行（作成予定）
├── playwright.config.ts         # Playwright の設定（E2Eテスト用）
├── playwright.screenshots.config.ts  # Playwright の設定（スクリーンショット用）
├── package.json                 # 依存パッケージと実行スクリプト
├── package-lock.json
└── .gitignore
```

## 成果物の流れ

1. **画面仕様書**（`docs/screens/`）：公式の仕様書がないため、今の画面の動きを正として仕様を書き起こす
   - 画面のスクリーンショットは、スクリプト（`screenshots/`）で撮って貼る。画面が変わっても撮り直しが簡単
   - 書き起こしの途中で見つけた不具合の疑いは、**不具合疑惑リスト**（`docs/suspected-issues.md`）に根拠つきで切り出す
2. **テスト計画書**（`docs/test-plan.md`）で、何をどこまでテストするかを決める
3. **テスト観点表**（`docs/test-viewpoints.md`）で、画面仕様書の項目ごとに確認すべき観点を洗い出す
4. 観点のうち、繰り返し確認したいものを **Playwright のテスト**（`tests/`）にする
5. **GitHub Actions**（`.github/workflows/`）で、push のたびに自動でテストを実行する

## 動かし方

### 準備（最初の1回）

```bash
npm ci
npx playwright install chromium
```

### スクリーンショットを撮る

```bash
npm run screenshots
```

`docs/screens/images/` の画像が上書きされます。

### テスト対象の切り替え

何も指定しないと、本番の [HOTEL PLANISPHERE](https://hotel-example-site.takeyaqa.dev/ja/) に対して動きます。

**ローカルで動かす（オフラインでも可）**

[hotel-example-site](https://github.com/takeyaqa/hotel-example-site) を clone し、そのフォルダを `HOTEL_SITE_DIR` に指定します。サイトの起動と停止は自動で行います。

```bash
git clone https://github.com/takeyaqa/hotel-example-site.git ../hotel-example-site

# Mac / Linux
HOTEL_SITE_DIR=../hotel-example-site npm run screenshots

# Windows（PowerShell）
$env:HOTEL_SITE_DIR="../hotel-example-site"; npm run screenshots
```

すでに起動しているサイトなど、別のURLに向けるときは `BASE_URL`（末尾は `/`）を指定します。

```bash
BASE_URL=http://localhost:8080/ja/ npm run screenshots
```
